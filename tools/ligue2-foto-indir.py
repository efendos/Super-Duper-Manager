"""
Ligue 2 eksik takim logolari ve oyuncu fotograflarini yerel bilgisayarda indirir
ve js/database-ligue-2.js dosyasini gunceller.

Kullanim (proje kok dizininden):
    python tools/ligue2-foto-indir.py
"""
import json
import os
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = os.path.join(ROOT, "veritabani", "ligue-2-2026-27")
TEAMS_DIR = os.path.join(BASE, "teams")
OUT_JS = os.path.join(ROOT, "js", "database-ligue-2.js")
HEADERS = {"User-Agent": "Mozilla/5.0 (compatible; SuperDuperManager/1.0)"}


def download_file(url, dest):
    if not url or not url.startswith("http"):
        return False
    req = urllib.request.Request(url, headers=HEADERS)
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            if resp.status == 200:
                data = resp.read()
                if len(data) > 200:
                    with open(dest, "wb") as f:
                        f.write(data)
                    return True
    except Exception:
        return False
    return False


def main():
    if not os.path.isdir(TEAMS_DIR):
        print("Klasor bulunamadi:", TEAMS_DIR)
        return

    logos_ok = logos_miss = 0
    photos_ok = photos_miss = 0
    teams = []

    for tfolder in sorted(os.listdir(TEAMS_DIR)):
        tpath = os.path.join(TEAMS_DIR, tfolder)
        tj = os.path.join(tpath, "team.json")
        if not os.path.isfile(tj):
            continue
        tdata = json.load(open(tj, encoding="utf-8"))
        tdata["folder"] = tfolder
        tdata["league"] = "Ligue 2"

        logo_file = tdata.get("logo_file") or "logo.png"
        logo_dest = os.path.join(tpath, logo_file)
        if not os.path.isfile(logo_dest):
            if download_file(tdata.get("logo_url"), logo_dest):
                logos_ok += 1
                print(f"[LOGO INDIRILDI] {tdata.get('name')}")
            else:
                logos_miss += 1

        pdir = os.path.join(tpath, "players")
        players = []
        if os.path.isdir(pdir):
            for pfolder in sorted(os.listdir(pdir)):
                pj = os.path.join(pdir, pfolder, "player.json")
                if not os.path.isfile(pj):
                    continue
                pdata = json.load(open(pj, encoding="utf-8"))
                pdata["folder"] = pfolder
                pfile = pdata.get("photo_file") or "photo.jpg"
                pdest = os.path.join(pdir, pfolder, pfile)
                if not os.path.isfile(pdest):
                    if download_file(pdata.get("photo_url"), pdest):
                        photos_ok += 1
                    else:
                        photos_miss += 1
                players.append(pdata)
        tdata["players"] = players
        teams.append(tdata)

    teams.sort(key=lambda t: (t.get("ovr_summary") or {}).get("average", 0), reverse=True)
    with open(OUT_JS, "w", encoding="utf-8") as f:
        f.write(f"/* Ligue 2 2026-27 veritabani ({len(teams)} kulup) */\n")
        f.write("const LIGUE_2_DATABASE = ")
        json.dump(teams, f, ensure_ascii=False, separators=(",", ":"))
        f.write(";\n")

    print(f"\nTamamlandi: {logos_ok} logo indirildi ({logos_miss} eksik/URL yok), {photos_ok} fotograf indirildi ({photos_miss} eksik/URL yok).")
    print("Guncellendi:", OUT_JS)


if __name__ == "__main__":
    main()
