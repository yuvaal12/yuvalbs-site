"""Counts open jobs in Israel: company boards (Greenhouse, Lever, Ashby), VC portfolio boards (Getro) and multinationals (Workday).
Writes sidedoor/data/jobs.json. Runs daily from GitHub Actions."""
import json, urllib.request, urllib.error, concurrent.futures as cf, datetime, re, pathlib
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

# --- Getro: Israeli/VC portfolio job boards (hundreds of companies each) ---
GETRO = [(474,'jobs.qumracapital.com'),(190,'jobs.tlv.partners'),(238,'jobs.vertexventures.co.il'),(8672,'jobs.accel.com'),(246,'jobs.insightpartners.com'),(222,'jobs.generalcatalyst.com'),(199,'jobs.sapphireventures.com'),(764,'jobs.ggvc.com')]
def post(u, body, headers):
    import time
    for i in range(4):
        try:
            r = urllib.request.Request(u, data=json.dumps(body).encode(), headers={'Content-Type':'application/json','Accept':'application/json','User-Agent':'Mozilla/5.0', **headers})
            with urllib.request.urlopen(r, timeout=40) as x: return json.load(x)
        except urllib.error.HTTPError as e:
            if e.code == 429: time.sleep(5*(i+1)); continue
            return None
        except Exception:
            time.sleep(2); continue
    return None
def getro(spec):
    cid, dom = spec; out = []; page = 0
    while page < 80:
        d = post(f'https://api.getro.com/api/v2/collections/{cid}/search/jobs', {"hitsPerPage":20,"page":page,"filters":{"searchable_locations":["Israel"]},"query":""}, {'Origin':f'https://{dom}','Referer':f'https://{dom}/'})
        jobs = ((d or {}).get('results') or {}).get('jobs') or []
        for j in jobs:
            org = j.get('organization') or {}
            locs = j.get('searchable_locations') or []
            out.append(dict(t=j.get('title',''), c=org.get('name',''), l=(locs[0] if locs else 'Israel'), u=j.get('url',''), d=datetime.datetime.fromtimestamp(j.get('created_at') or 0, datetime.timezone.utc).strftime('%Y-%m-%d'), w=(j.get('work_mode') or '').replace('_','-')))
        if len(jobs) < 20: break
        page += 1
    return out
# --- Workday: multinationals with Israeli R&D (country facet = Israel) ---
WD = [('nvidia.wd5.myworkdayjobs.com','nvidia','NVIDIAExternalCareerSite','NVIDIA'),('kla.wd1.myworkdayjobs.com','kla','Search','KLA'),('marvell.wd1.myworkdayjobs.com','marvell','MarvellCareers','Marvell'),('salesforce.wd12.myworkdayjobs.com','salesforce','External_Career_Site','Salesforce'),('medtronic.wd1.myworkdayjobs.com','medtronic','MedtronicCareers','Medtronic'),('gehc.wd5.myworkdayjobs.com','gehc','GEHC_ExternalSite','GE HealthCare'),('cadence.wd1.myworkdayjobs.com','cadence','External_Careers','Cadence'),('intel.wd1.myworkdayjobs.com','intel','External','Intel'),('amat.wd1.myworkdayjobs.com','amat','External','Applied Materials'),('paypal.wd1.myworkdayjobs.com','paypal','jobs','PayPal'),('qualcomm.wd5.myworkdayjobs.com','qualcomm','External','Qualcomm'),('broadcom.wd1.myworkdayjobs.com','broadcom','External_Career','Broadcom'),('dell.wd1.myworkdayjobs.com','dell','External','Dell'),('hp.wd5.myworkdayjobs.com','hp','ExternalCareerSite','HP'),('motorolasolutions.wd5.myworkdayjobs.com','motorolasolutions','Careers','Motorola Solutions'),('philips.wd3.myworkdayjobs.com','philips','jobs-and-careers','Philips'),('jj.wd5.myworkdayjobs.com','jj','JJ','Johnson & Johnson'),('amdocs.wd3.myworkdayjobs.com','amdocs','Amdocs','Amdocs'),('ebay.wd5.myworkdayjobs.com','ebay','apply','eBay'),('citi.wd5.myworkdayjobs.com','citi','2','Citi')]
def workday(spec):
    import time
    host, ten, site, name = spec; u = f'https://{host}/wday/cxs/{ten}/{site}/jobs'
    d = post(u, {"appliedFacets":{},"limit":1,"offset":0,"searchText":""}, {})
    if not d: return []
    fac = None
    for f in d.get('facets', []):
        vals = []
        def walk(vs):
            for v in vs:
                if 'values' in v: walk(v['values'])
                elif (v.get('descriptor') or '').strip().lower() == 'israel': vals.append(v['id'])
        walk(f.get('values', []))
        if vals: fac = {f['facetParameter']: vals}; break
    if not fac: return []
    out = []; off = 0
    while off < 2000:
        time.sleep(1)
        r = post(u, {"appliedFacets":fac,"limit":20,"offset":off,"searchText":""}, {})
        js = (r or {}).get('jobPostings') or []
        for j in js:
            out.append(dict(t=j.get('title',''), c=name, l=j.get('locationsText','Israel'), u=f'https://{host}/{site}'+(j.get('externalPath') or ''), d='', w=''))
        if len(js) < 20: break
        off += 20
    return out


# --- Israeli company directory (ATS identifiers): Comeet, SmartRecruiters, plus extra GH/Lever/Ashby/Workday ---
DIR = json.loads((pathlib.Path(__file__).resolve().parent / 'il_companies.json').read_text())
def page_json(html, key):
    i = html.find(key + ' = ')
    if i < 0: return None
    i = html.find('=', i) + 1
    while html[i] in ' \t': i += 1
    dec = json.JSONDecoder()
    try: return dec.raw_decode(html[i:])[0]
    except ValueError: return None
def comeet_co(c):
    url = f"https://www.comeet.com/jobs/{c['slug']}/{c['uid']}"
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent':'Mozilla/5.0'}), timeout=40) as r: html = r.read().decode('utf8','ignore')
    except Exception: return []
    out = []
    for p in page_json(html, 'COMPANY_POSITIONS_DATA') or []:
        loc = p.get('location') or {}
        if loc.get('country') not in (None, '', 'IL') and not isr(json.dumps(loc, ensure_ascii=False)): continue
        if not loc.get('country') and not isr(json.dumps(loc, ensure_ascii=False)): continue
        out.append(dict(t=p.get('name',''), c=c['n'], l=loc.get('city') or loc.get('name') or 'Israel', u=p.get('urlActivePage') or p.get('urlComeetHostedPage') or url, d=(p.get('timeUpdated') or '')[:10], w=(p.get('workplace_type') or '')))
    return out
def smartr(c):
    out = []; off = 0
    while off < 1000:
        d = get(f"https://api.smartrecruiters.com/v1/companies/{c['slug']}/postings?country=il&limit=100&offset={off}") or {}
        cont = d.get('content') or []
        for j in cont:
            loc = j.get('location') or {}
            out.append(dict(t=j.get('name',''), c=c['n'], l=loc.get('city') or 'Israel', u=f"https://jobs.smartrecruiters.com/{c['slug']}/{j.get('id','')}", d=(j.get('releasedDate') or '')[:10], w='remote' if loc.get('remote') else ''))
        if len(cont) < 100: break
        off += 100
    return out
def dir_row(c):
    pf = c.get('platform')
    try:
        if pf == 'comeet': rs = comeet_co(c)
        elif pf == 'smartrecruiters': rs = smartr(c)
        elif pf == 'greenhouse': rs = gh(c.get('slug') or c.get('token'))
        elif pf == 'lever': rs = lv(c.get('slug'))
        elif pf == 'ashby': rs = ash(c.get('slug'))
        else: return []
    except Exception: return []
    for r in rs: r['c'] = c['n']
    return rs

with cf.ThreadPoolExecutor(12) as ex:
    rows = [r for f, lst in ((gh, GH), (lv, LV), (ash, ASH)) for res in ex.map(f, lst) for r in res]
for r in rows: r['c'] = NAMES.get(r['c'], r['c'])
with cf.ThreadPoolExecutor(8) as ex:
    rows += [r for res in ex.map(dir_row, [c for c in DIR if c.get('platform') != 'workday']) for r in res]
known_wd = {w[1] for w in WD}
WD += [(c['host'], c['tenant'], c['site'], c['n']) for c in DIR if c.get('platform') == 'workday' and c.get('tenant') not in known_wd]
with cf.ThreadPoolExecutor(4) as ex:
    rows += [r for res in ex.map(getro, GETRO) for r in res]
with cf.ThreadPoolExecutor(3) as ex:
    rows += [r for res in ex.map(workday, WD) for r in res]
def key(r):
    u = re.sub(r'[?#].*$', '', (r.get('u') or '').lower()).rstrip('/')
    return u or (r['c'].lower()+'|'+r['t'].lower())
seen = set(); uniq = []
for r in rows:
    k = key(r); k2 = r['c'].lower()+'|'+r['t'].lower()+'|'+(r.get('l') or '').lower()[:12]
    if k in seen or k2 in seen: continue
    seen.add(k); seen.add(k2); uniq.append(r)
rows = uniq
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
