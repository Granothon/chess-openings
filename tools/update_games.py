"""Fetch a player's public chess.com games and write the files the trainer uses.

    python tools/update_games.py [usernames] [min_rating] [max_rating]

Keeps standard games against opponents rated min..max (default: 500 700). Several user names of
the same player are joined with commas. The names are remembered in my-games/users.txt, which is not
published, so later runs need no arguments. Games that ended after ALL_FROM are kept whatever the
rating: they show the player's present level. Writes
  js/data/my-games.js        opening moves only, read by the "My mistakes" drill; of each user
                             name it gets only the first two letters
  my-games/<users>-vs-<min>-<max>.pgn   the full games (<users> joined with "+")
Games that were not in my-games.js before get "new":1: they are the latest batch, which the app
compares with the older games. Unseen games from before the day of the newest saved game are old
games added late (a second user name, wider rating limits) and join the older games instead. If a
run finds nothing new, the previous batch stays marked.
Needs only the Python standard library. No login: the chess.com API is public.
"""
import json
import re
import sys
import time
import urllib.request
from pathlib import Path

LO = int(sys.argv[2]) if len(sys.argv) > 2 else 500
HI = int(sys.argv[3]) if len(sys.argv) > 3 else 700
ALL_FROM = 1798293600  # 26 December 2026, 14:00 UTC: from here on every opponent counts
PLIES = 24  # half-moves kept per game; the opening book is never deeper than this
ROOT = Path(__file__).resolve().parent.parent
NAMES = ROOT / "my-games" / "users.txt"  # the real user names; this folder is not published
DRAWS = {"agreed", "repetition", "stalemate", "insufficient", "50move", "timevsinsufficient"}


def user_names():
    """The names from the command line (remembered for the next run) or from users.txt."""
    if len(sys.argv) > 1:
        NAMES.parent.mkdir(exist_ok=True)
        NAMES.write_text(sys.argv[1].lower() + "\n", encoding="utf-8")
    if not NAMES.exists():
        sys.exit("Give your chess.com user name: python tools/update_games.py <name[,name]> [min] [max]")
    return [u.strip() for u in NAMES.read_text(encoding="utf-8").lower().replace("\n", ",").split(",") if u.strip()]


def masked(user):
    """What the published files show of a user name."""
    return user[:2] + "***"


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "opening-trainer/1.0"})
    for attempt in range(4):
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                return json.load(r)
        except OSError as e:
            if attempt == 3:
                raise
            print("  retrying after:", e)
            time.sleep(3 * (attempt + 1))


def san_moves(pgn):
    body = pgn.split("\n\n", 1)[1] if "\n\n" in pgn else ""
    body = re.sub(r"\{[^}]*\}", " ", body)
    tokens = (re.sub(r"^\d+\.+", "", t) for t in body.split())
    return [t for t in tokens if t and t not in ("1-0", "0-1", "1/2-1/2", "*")]


def previous_batch():
    """Links of the games already saved, of those marked as new, and the day of the newest one."""
    path = ROOT / "js" / "data" / "my-games.js"
    if not path.exists():
        return set(), set(), ""
    text = path.read_text(encoding="utf-8")
    games = json.loads(text[text.index("{"):text.rindex("}") + 1])["games"]
    newest = max((g["d"] for g in games), default="")
    return {g["u"] for g in games}, {g["u"] for g in games if g.get("new")}, newest


def main():
    users = user_names()
    kept, total, seen = [], 0, set()
    archives = [(user, url) for user in users
                for url in get(f"https://api.chess.com/pub/player/{user}/games/archives")["archives"]]
    for user, url in archives:
        games = get(url)["games"]
        total += len(games)
        print(masked(user), url[-7:], len(games), "games")
        for g in games:
            pgn = g.get("pgn", "")
            if g.get("rules") != "chess" or not pgn or "[SetUp " in pgn or g["url"] in seen:
                continue
            seen.add(g["url"])
            white = g["white"]["username"].lower() == user
            me, opp = (g["white"], g["black"]) if white else (g["black"], g["white"])
            if g["end_time"] < ALL_FROM and not LO <= opp["rating"] <= HI:
                continue
            result = "win" if me["result"] == "win" else "draw" if me["result"] in DRAWS else "loss"
            row = {
                "s": "w" if white else "b", "r": result,
                "d": time.strftime("%Y-%m-%d", time.gmtime(g["end_time"])),
                "u": g["url"], "m": " ".join(san_moves(pgn)[:PLIES])}
            if me["result"] == "timeout":
                row["time"] = 1     # lost on time
            kept.append((g["end_time"], pgn.strip(), row))
        time.sleep(0.3)

    kept.sort(key=lambda k: k[0])
    old, marked, newest = previous_batch()
    unseen = {k[2]["u"] for k in kept} - old if old else set()
    fresh = {k[2]["u"] for k in kept if k[2]["d"] >= newest} & unseen
    for k in kept:
        if k[2]["u"] in (fresh or marked):
            k[2]["new"] = 1
    head = {"user": "+".join(masked(u) for u in users), "min": LO, "max": HI, "updated": time.strftime("%Y-%m-%d")}
    rows = ",\n".join("  " + json.dumps(k[2], separators=(",", ":")) for k in kept)
    js = ("/* Generated by tools/update_games.py - do not edit by hand. */\n"
          f"window.MY_GAMES = {json.dumps(head)[:-1]}, \"games\": [\n{rows}\n]}};\n")
    (ROOT / "js" / "data" / "my-games.js").write_text(js, encoding="utf-8")
    out = ROOT / "my-games"
    out.mkdir(exist_ok=True)
    (out / f"{'+'.join(users)}-vs-{LO}-{HI}.pgn").write_text("\n\n".join(k[1] for k in kept) + "\n", encoding="utf-8")
    late = f" ({len(unseen - fresh)} older games added)" if unseen - fresh else ""
    print(f"{total} games read, {len(kept)} saved, {len(fresh)} of them new{late}.")


if __name__ == "__main__":
    main()
