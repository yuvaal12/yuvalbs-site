"""Counts open jobs in Israel from public company job boards (Greenhouse, Lever, Ashby).
Writes sidedoor/data/jobs.json. Runs daily from GitHub Actions."""
import json, urllib.request, concurrent.futures as cf, datetime, re, pathlib
GH = "apiiro appsflyer axonius bigid bringg catonetworks chainguard connecteam cymulate doitintl dreamgames duda encore fireblocks forter gongio hyperproof island jfrog lightrun nanit nice optimove pagaya payoneer riskified saltsecurity scaleops sentinellabs similarweb taboola transmitsecurity via wizinc yotpo zoominfo".split()
LV = "cloudinary dreamgames walkme".split()
ASH = "1password aim bounce doit finout harmonic harmony honeybook lemonade lumana matia moonactive oneschema orca paddle prompt redis sisense snappy snyk unit vio wonderful".split()
CITIES = ['israel','tel aviv','tel-aviv','haifa','herzliya','jerusalem','petah','petach','ramat gan','yokneam','netanya','raanana',"ra'anana",'caesarea','beer sheva','rehovot','hod hasharon','kfar saba','givatayim','bnei brak','or yehuda','airport city','modiin','nazareth','karmiel','hadera','רמת גן','תל אביב','חיפה','ישראל']
DESIGN = re.compile(r'design|ux|ui\b|ui/|product designer|creative|brand', re.I)
def get(u):
    try:
        with urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'sidedoor-counter'}), timeout=30) as r:
            return json.load(r)
    except Exception:
        return None
def isr(text): t = text.lower(); return any(c in t for c in CITIES)
NAMES = {'apiiro':'Apiiro','bringg':'Bringg','chainguard':'Chainguard','cymulate':'Cymulate','doitintl':'DoiT','doit':'DoiT','dreamgames':'Dream Games','encore':'Encore','finout':'Finout','harmonic':'Harmonic','honeybook':'HoneyBook','hyperproof':'Hyperproof','lightrun':'Lightrun','moonactive':'Moon Active','nanit':'Nanit','nice':'NICE','oneschema':'OneSchema','optimove':'Optimove','orca':'Orca Security','paddle':'Paddle','prompt':'Prompt Security','redis':'Redis','saltsecurity':'Salt Security','scaleops':'ScaleOps','sentinellabs':'SentinelOne','sisense':'Sisense','snappy':'Snappy','snyk':'Snyk','unit':'Unit','vio':'Vio','zoominfo':'ZoomInfo','cloudinary':'Cloudinary','aim':'Aim Security','bounce':'Bounce','wizinc':'Wiz','riskified':'Riskified','payoneer':'Payoneer','taboola':'Taboola','similarweb':'Similarweb','catonetworks':'Cato Networks','axonius':'Axonius','transmitsecurity':'Transmit Security','gongio':'Gong','appsflyer':'AppsFlyer','yotpo':'Yotpo','island':'Island','orcasecurity':'Orca Security','jfrog':'JFrog','forter':'Forter','connecteam':'Connecteam','via':'Via','bigid':'BigID','duda':'Duda','fireblocks':'Fireblocks','lightricks':'Lightricks','melio':'Melio','pagaya':'Pagaya','walkme':'WalkMe','1password':'1Password','matia':'Matia','lemonade':'Lemonade','wonderful':'Wonderful','harmony':'Harmony','lumana':'Lumana','deel':'Deel'}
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
