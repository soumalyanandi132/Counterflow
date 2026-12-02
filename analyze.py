import csv,json,datetime,collections,statistics
from pathlib import Path
rows=list(csv.DictReader(open('bakery.csv',encoding='utf-8-sig')))
orders={}
for r in rows:
 try: dt=datetime.datetime.strptime(r['Date']+' '+r['Time'],'%d-%m-%Y %H:%M:%S')
 except ValueError: continue
 key=(r['Date'],r['Transaction'])
 if r['Item'].strip().upper() != 'NONE': orders.setdefault(key,dt)
days=collections.Counter(dt.date().isoformat() for dt in orders.values()); hours=collections.Counter(dt.hour for dt in orders.values()); slots=collections.Counter((dt.hour*4+dt.minute//15) for dt in orders.values()); busiest=days.most_common(1)[0]
arrivals=sorted((dt.hour*3600+dt.minute*60+dt.second) for dt in orders.values() if dt.date().isoformat()==busiest[0])
summary={'orders':len(orders),'items':len(rows),'days':len(days),'start':min(days),'end':max(days),'peak_hour':hours.most_common(1)[0][0], 'peak_hour_orders':hours.most_common(1)[0][1], 'lunch_orders':sum(v for k,v in hours.items() if 11<=k<14), 'hours':[hours[i] for i in range(24)], 'busiest_day':busiest[0], 'busiest_orders':busiest[1], 'arrivals':arrivals}
Path('dist/data.json').write_text(json.dumps(summary,separators=(',',':')),encoding='utf-8')
print(json.dumps({k:v for k,v in summary.items() if k!='arrivals'},indent=2))
