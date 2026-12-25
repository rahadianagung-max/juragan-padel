# hitung pemasangan Vercel 24 jam terakhir (jendela bergulir) dari status GitHub repo juragan-padel
import json,subprocess,datetime as D
from concurrent.futures import ThreadPoolExecutor as E
A='https://api.github.com/repos/rahadianagung-max/juragan-padel/'
g=lambda p:json.loads(subprocess.run(['curl','-s','-m','20',A+p],capture_output=True,text=True).stdout)
now=D.datetime.now(D.timezone.utc);t=now-D.timedelta(hours=24);p=lambda s:D.datetime.fromisoformat(s.replace('Z','+00:00'))
c=[x['sha'] for x in g('commits?per_page=100&since='+(t-D.timedelta(hours=1)).strftime('%FT%TZ'))]
d={}
with E(8) as e:
    for r in e.map(lambda s:g(f'commits/{s}/statuses?per_page=100'),c):
        for x in r:
            if 'Vercel' in x['context'] and x['state']!='failure' or 'limited' in (x['description'] or ''):
                k=x['target_url'];d[k]=min(d.get(k,x['created_at']),x['created_at'])
w=sorted(p(v) for v in d.values() if p(v)>t);W=D.timezone(D.timedelta(hours=7))
print('commit',len(c),'| pemasangan 24 jam',len(w),'dari 100 | sisa',100-len(w))
if w:
    print('pertama',w[0].astimezone(W).strftime('%d %b %H:%M WIB'),'| terakhir',w[-1].astimezone(W).strftime('%d %b %H:%M WIB'))
    print('6 jam terakhir',sum(v>now-D.timedelta(hours=6) for v in w))
print('rate limited:',any('build-rate-limit' in k for k in d))
