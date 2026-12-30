#!/usr/bin/env python3
"""Apollo lookups for the hiring-manager-finder skill. Standard library only.

  search  Free. Lists people and titles at one or more companies.
  reveal  Paid. Gets full names and LinkedIn URLs for picked Apollo IDs.
          Prints an estimate and stops unless run with --yes.

API docs: https://docs.apollo.io/reference/people-api-search
          https://docs.apollo.io/reference/bulk-people-enrichment
"""

import argparse
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

BASE_URL = "https://api.apollo.io/api/v1"
SKILL_DIR = Path(__file__).resolve().parent.parent
REPO_ROOT = SKILL_DIR.parents[2]
RUNS_DIR = SKILL_DIR / "runs"

SENIORITIES = ["owner", "founder", "c_suite", "partner", "vp", "head", "director", "manager"]
RECRUITER_TITLES = ["recruiter", "talent acquisition", "talent partner", "sourcer", "head of talent"]
PER_PAGE = 100
BATCH_SIZE = 10
MAX_RETRIES = 3
MAX_WAIT_SECONDS = 90


class ApolloError(Exception):
    """maybe_processed is True when Apollo may have handled (and charged for) the request."""

    def __init__(self, message, maybe_processed=False):
        super().__init__(message)
        self.maybe_processed = maybe_processed


def load_key():
    key = os.environ.get("APOLLO_API_KEY", "").strip()
    if key:
        return key
    for name in (".env.local", ".env"):
        path = REPO_ROOT / name
        if not path.is_file():
            continue
        for line in path.read_text(encoding="utf-8").splitlines():
            match = re.match(r"\s*(?:export\s+)?APOLLO_API_KEY\s*=\s*(.*)", line)
            if match:
                key = match.group(1).strip().strip("\"'")
                if key:
                    return key
    raise ApolloError("APOLLO_API_KEY is not set. Add it to .env.local in the repo root.")


def error_detail(error):
    try:
        body = json.loads(error.read().decode("utf-8"))
        details = body.get("error_details") or {}
        return str(details.get("message") or body.get("error_message") or body.get("error") or "")
    except (ValueError, AttributeError, OSError):
        return ""


def retry_seconds(error, attempt):
    try:
        return max(1, int(error.headers.get("retry-after", "")))
    except ValueError:
        return 5 * 2**attempt


def post(path, key, params, body=None):
    url = f"{BASE_URL}/{path}?{urllib.parse.urlencode(params, doseq=True)}"
    headers = {
        "x-api-key": key,
        "Content-Type": "application/json",
        "Accept": "application/json",
        "User-Agent": "hiring-manager-finder/1.0",
    }
    data = json.dumps(body or {}).encode("utf-8")
    for attempt in range(MAX_RETRIES + 1):
        request = urllib.request.Request(url, data=data, headers=headers, method="POST")
        try:
            with urllib.request.urlopen(request, timeout=60) as response:
                return json.loads(response.read().decode("utf-8"))
        except urllib.error.HTTPError as error:
            if error.code == 429:
                wait = retry_seconds(error, attempt)
                if attempt < MAX_RETRIES and wait <= MAX_WAIT_SECONDS:
                    print(f"Rate limited. Waiting {wait}s.", file=sys.stderr)
                    time.sleep(wait)
                    continue
                raise ApolloError(f"Apollo's rate limit is still in effect. Try again in about {wait}s.")
            hint = {
                401: " Check that APOLLO_API_KEY is correct.",
                403: " The key may lack access to this endpoint, or the account may not be eligible"
                " (free accounts need a work email address).",
            }.get(error.code, "")
            raise ApolloError(
                f"Apollo returned HTTP {error.code}. {error_detail(error)}{hint}",
                maybe_processed=error.code >= 500,
            )
        except (OSError, ValueError) as error:
            raise ApolloError(f"No usable answer from Apollo: {error}", maybe_processed=True)


def read_json(path, default):
    return json.loads(path.read_text(encoding="utf-8")) if path.is_file() else default


def write_json(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    temporary = path.with_suffix(".tmp")
    temporary.write_text(json.dumps(value, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    temporary.replace(path)


def clean_domain(value):
    value = value.strip().lower()
    host = urllib.parse.urlsplit(value if "://" in value else f"//{value}").hostname or ""
    host = host[4:] if host.startswith("www.") else host
    if not re.fullmatch(r"([a-z0-9-]+\.)+[a-z0-9-]{2,}", host):
        raise ApolloError(f"'{value}' is not a company website. Use something like example.com.")
    return host


def search_company(key_loader, domain, label, filters, pages, refresh):
    """Fetch up to `pages` pages, reusing saved pages from an identical search."""
    path = RUNS_DIR / "companies" / f"{domain}.json"
    saved = read_json(path, {"domain": domain, "searches": {}})
    cache_key = json.dumps(filters, sort_keys=True)
    result = None if refresh else saved["searches"].get(cache_key)
    if result is None:
        result = {"label": label, "total": None, "pages_fetched": 0, "people": []}

    fetched = False
    while result["pages_fetched"] < pages:
        if result["total"] is not None and result["pages_fetched"] * PER_PAGE >= result["total"]:
            break
        page = result["pages_fetched"] + 1
        params = {
            **filters,
            "q_organization_domains_list[]": [domain],
            "page": page,
            "per_page": PER_PAGE,
        }
        data = post("mixed_people/api_search", key_loader(), params)
        seen = {person["id"] for person in result["people"]}
        for person in data.get("people") or []:
            if person["id"] in seen:
                continue
            result["people"].append(
                {
                    "id": person["id"],
                    "first_name": person.get("first_name"),
                    "last_name_hint": person.get("last_name_obfuscated"),
                    "title": person.get("title"),
                    "company": (person.get("organization") or {}).get("name"),
                }
            )
        result["total"] = data.get("total_entries") or 0
        result["pages_fetched"] = page
        result["searched_at"] = datetime.now(timezone.utc).isoformat(timespec="seconds")
        saved["searches"][cache_key] = result
        write_json(path, saved)
        fetched = True
    return result, fetched


def print_search(domain, result, fetched):
    source = "new search" if fetched else "saved results"
    print(f"\n## {domain}: {result['label']} ({source})")
    print(f"{len(result['people'])} people listed, {result['total']} matched in Apollo.")
    if result["pages_fetched"] * PER_PAGE < result["total"]:
        print(f"MORE AVAILABLE: raise --pages above {result['pages_fetched']} to see the rest.")
    if result["people"]:
        print("id | name | title | current company")
    for person in result["people"]:
        name = " ".join(filter(None, [person["first_name"], person["last_name_hint"]]))
        print(f"{person['id']} | {name} | {person['title'] or '(no title)'} | {person['company'] or '?'}")


def run_search(args):
    if args.pages < 1:
        raise ApolloError("--pages must be at least 1.")
    domains = list(dict.fromkeys(clean_domain(value) for value in args.websites))
    location = {"person_locations[]": sorted(args.location)} if args.location else {}
    searches = [("leaders", {"person_seniorities[]": sorted(args.seniority or SENIORITIES), **location})]
    if args.recruiters:
        searches.append(("recruiters", {"person_titles[]": RECRUITER_TITLES, **location}))
    for domain in domains:
        for label, filters in searches:
            result, fetched = search_company(load_key, domain, label, filters, args.pages, args.refresh)
            print_search(domain, result, fetched)


def match_people(ids, matches):
    """Pair each requested ID with its match: by ID first, then by position."""
    by_id = {match["id"]: match for match in matches if match and match.get("id")}
    same_length = len(matches) == len(ids)
    paired = {}
    for index, person_id in enumerate(ids):
        if person_id in by_id:
            paired[person_id] = by_id[person_id]
        elif same_length and (matches[index] or {}).get("id") not in ids:
            paired[person_id] = matches[index]
        else:
            paired[person_id] = None
    return paired


def print_reveals(ids, saved):
    print("\nid | status | name | title | linkedin")
    for person_id in ids:
        person = saved.get(person_id, {"status": "not looked up"})
        fields = [person.get("name"), person.get("title"), person.get("linkedin_url")]
        print(" | ".join([person_id, person["status"], *(field or "-" for field in fields)]))


def run_reveal(args):
    ids = list(dict.fromkeys(args.ids))
    invalid = [value for value in ids if not re.fullmatch(r"[0-9a-f]{24}", value)]
    if invalid:
        raise ApolloError(f"Not Apollo IDs: {', '.join(invalid)}")

    path = RUNS_DIR / "reveals.json"
    saved = read_json(path, {})
    todo = [value for value in ids if value not in saved]
    print(f"{len(ids)} people requested, {len(ids) - len(todo)} already looked up, {len(todo)} to look up.")
    print(f"Estimated cost: up to {len(todo)} Apollo credits (about 1 per person found).")
    if todo and not args.yes:
        print("Nothing spent. Get the user's approval, then run again with --yes.")
        return
    if not todo:
        print_reveals(ids, saved)
        return

    key = load_key()
    params = {
        "reveal_personal_emails": "false",
        "reveal_phone_number": "false",
        "run_waterfall_email": "false",
        "run_waterfall_phone": "false",
    }
    spent = 0
    for start in range(0, len(todo), BATCH_SIZE):
        batch = todo[start : start + BATCH_SIZE]
        # Saved before the call, so a crash or timeout can't lead to paying twice.
        saved.update({person_id: {"status": "unknown"} for person_id in batch})
        write_json(path, saved)
        try:
            data = post("people/bulk_match", key, params, {"details": [{"id": value} for value in batch]})
        except ApolloError as error:
            if error.maybe_processed:
                print("This batch may have been charged. Check credit usage in Apollo.", file=sys.stderr)
            else:
                for person_id in batch:
                    del saved[person_id]
                write_json(path, saved)
            print(f"Credits used before the error: {spent}")
            print_reveals(ids, saved)
            raise
        for person_id, match in match_people(batch, data.get("matches") or []).items():
            saved[person_id] = (
                {
                    "status": "found",
                    "name": match.get("name"),
                    "title": match.get("title"),
                    "linkedin_url": match.get("linkedin_url"),
                }
                if match
                else {"status": "not found"}
            )
        write_json(path, saved)
        spent += data.get("credits_consumed") or 0
    print(f"Credits used, as reported by Apollo: {spent}")
    print_reveals(ids, saved)


def main():
    parser = argparse.ArgumentParser(description="Apollo lookups for hiring-manager-finder.")
    commands = parser.add_subparsers(dest="command", required=True)

    search = commands.add_parser("search", help="list people and titles (free)")
    search.add_argument("websites", nargs="+", help="company websites, such as example.com")
    search.add_argument("--recruiters", action="store_true", help="also search for recruiters")
    search.add_argument("--location", action="append", help="where the person lives; repeatable")
    search.add_argument("--seniority", action="append", help="replace the default levels; repeatable",
                        choices=[*SENIORITIES, "senior", "entry", "intern"])
    search.add_argument("--pages", type=int, default=2, help="pages of 100 per search (default 2)")
    search.add_argument("--refresh", action="store_true", help="ignore saved results")
    search.set_defaults(run=run_search)

    reveal = commands.add_parser("reveal", help="get names and LinkedIn URLs (uses credits)")
    reveal.add_argument("ids", nargs="+", help="Apollo person IDs from search")
    reveal.add_argument("--yes", action="store_true", help="spend the credits")
    reveal.set_defaults(run=run_reveal)

    args = parser.parse_args()
    try:
        args.run(args)
    except ApolloError as error:
        print(f"Error: {error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
