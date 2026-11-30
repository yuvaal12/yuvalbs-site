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
NAMES = {'wizinc':'Wiz','riskified':'Riskified','payoneer':'Payoneer','taboola':'Taboola','similarweb':'Similarweb','catonetworks':'Cato Networks','axonius':'Axonius','transmitsecurity':'Transmit Security','gongio':'Gong','appsflyer':'AppsFlyer','yotpo':'Yotpo','island':'Island','orcasecurity':'Orca Security','jfrog':'JFrog','forter':'Forter','connecteam':'Connecteam','via':'Via','bigid':'BigID','duda':'Duda','fireblocks':'Fireblocks','lightricks':'Lightricks','melio':'Melio','pagaya':'Pagaya','walkme':'WalkMe','1password':'1Password','matia':'Matia','lemonade':'Lemonade','wonderful':'Wonderful','harmony':'Harmony','lumana':'Lumana','deel':'Deel'}
def gh(t):
    d = get(f'https://boards-api.greenhouse.io/v1/boards/{t}/jobs') or {}
    return [dict(t=j.get('title',''), c=t, l=(j.get('location') or {}).get('name',''), u=j.get('absolute_url',''), d=(j.get('updated_at') or '')[:10]) for j in d.get('jobs', []) if isr(json.dumps(j.get('location', {}), ensure_ascii=False))]
def lv(t):
    d = get(f'https://api.lever.co/v0/postings/{t}?mode=json') or []
    return [dict(t=j.get('text',''), c=t, l=(j.get('categories') or {}).get('location',''), u=j.get('hostedUrl',''), d=datetime.datetime.fromtimestamp((j.get('createdAt') or 0)/1000, datetime.timezone.utc).strftime('%Y-%m-%d')) for j in d if isinstance(j, dict) and isr(json.dumps(j.get('categories', {}), ensure_ascii=False))]
def ash(t):
    d = get(f'https://api.ashbyhq.com/posting-api/job-board/{t}') or {}
    return [dict(t=j.get('title',''), c=t, l=j.get('location',''), u=j.get('jobUrl',''), d=(j.get('publishedAt') or '')[:10], w=j.get('workplaceType') or '') for j in d.get('jobs', []) if isr(json.dumps([j.get('location'), j.get('secondaryLocations'), j.get('address')], ensure_ascii=False))]
with cf.ThreadPoolExecutor(12) as ex:
    rows = [r for f, lst in ((gh, GH), (lv, LV), (ash, ASH)) for res in ex.map(f, lst) for r in res]
for r in rows: r['c'] = NAMES.get(r['c'], r['c'])
companies = sorted({r['c'] for r in rows})
out = {
    'count': len(rows),
    'design': sum(1 for r in rows if DESIGN.search(r['t'])),
    'companies': len(companies),
    'updated': datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%MZ'),
}
p = pathlib.Path(__file__).resolve().parent.parent / 'sidedoor' / 'data' / 'jobs.json'
p.write_text(json.dumps(out, ensure_ascii=False))
rows.sort(key=lambda r: r.get('d',''), reverse=True)
(p.parent / 'jobs_list.json').write_text(json.dumps({'updated': out['updated'], 'jobs': rows}, ensure_ascii=False))
print(out)
