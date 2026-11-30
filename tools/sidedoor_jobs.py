"""Counts open jobs in Israel from public company job boards (Greenhouse, Lever, Ashby).
Writes sidedoor/data/jobs.json. Runs daily from GitHub Actions."""
import json, urllib.request, concurrent.futures as cf, datetime, re, pathlib
GH = "wizinc riskified payoneer taboola similarweb catonetworks axonius transmitsecurity gongio appsflyer yotpo island orcasecurity jfrog forter connecteam via bigid duda fireblocks lightricks melio pagaya".split()
LV = "walkme".split()
ASH = "1password matia lemonade wonderful harmony lumana deel".split()
CITIES = ['israel','tel aviv','tel-aviv','haifa','herzliya','jerusalem','petah','petach','ramat gan','yokneam','netanya','raanana',"ra'anana",'caesarea','beer sheva','rehovot','hod hasharon','kfar saba','givatayim','bnei brak','or yehuda','airport city','modiin','nazareth','karmiel','hadera','רמת גן','תל אביב','חיפה','ישראל']
DESIGN = re.compile(r'design|ux|ui\b|ui/|product designer|creative|brand', re.I)
def get(u):
    try:
        with urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'sidedoor-counter'}), timeout=30) as r:
            return json.load(r)
    except Exception:
        return None
def isr(text): t = text.lower(); return any(c in t for c in CITIES)
def gh(t):
    d = get(f'https://boards-api.greenhouse.io/v1/boards/{t}/jobs') or {}
    return [(j.get('title',''), t) for j in d.get('jobs', []) if isr(json.dumps(j.get('location', {}), ensure_ascii=False))]
def lv(t):
    d = get(f'https://api.lever.co/v0/postings/{t}?mode=json') or []
    return [(j.get('text',''), t) for j in d if isinstance(j, dict) and isr(json.dumps(j.get('categories', {}), ensure_ascii=False))]
def ash(t):
    d = get(f'https://api.ashbyhq.com/posting-api/job-board/{t}') or {}
    return [(j.get('title',''), t) for j in d.get('jobs', []) if isr(json.dumps([j.get('location'), j.get('secondaryLocations'), j.get('address')], ensure_ascii=False))]
with cf.ThreadPoolExecutor(12) as ex:
    rows = [r for f, lst in ((gh, GH), (lv, LV), (ash, ASH)) for res in ex.map(f, lst) for r in res]
companies = sorted({c for _, c in rows})
out = {
    'count': len(rows),
    'design': sum(1 for t, _ in rows if DESIGN.search(t)),
    'companies': len(companies),
    'updated': datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%MZ'),
}
p = pathlib.Path(__file__).resolve().parent.parent / 'sidedoor' / 'data' / 'jobs.json'
p.write_text(json.dumps(out, ensure_ascii=False))
print(out)
