"""Round 171 — boss length and hits-to-fall from r171_bal_prof.json (Wayfarer: boss health × 2, hit = (atk+element)×100/(100+1.5×def), ×2 Sovereign / ×0.35 other vs a ward; a plain boss hit = max(armor share, 10 % of health)). Writes r171_bal_ttk.json."""
import os
H=os.path.dirname(os.path.abspath(__file__))
import json
o=json.load(open(os.path.join(H,'r171_bal_prof.json')))
B=[('Grubnash (Gildenmark boss)',1,342,9,4,[1,1.1],0),('Granny Greenteeth (Fernheim)',2,504,12,6,[1,1.15,1.3],0),('Brokkrun (Cragland)',3,648,18,12,[1,1.15,1.25,1.35],0),
   ('Malgorath (Cinderheim)',4,936,28,13,[1,1.1,1.2,1.3,1.4],0),('Krag, forge-master',4,1350,30,12,[1,1.1,1.2],1),('Surtharn',5,1500,34,14,[1,1.05,1.1,1.15,1.2,1.3],1),('Solmyrk',5,1800,36,15,[1,1.1,1.25],1)]
def row(P,b,famk=1.0):
  nm,s,hp,atk,df,ph,ward=b; p=P[s]; T=hp*2*sum(ph)
  sov = p['w'].startswith('sov')
  m = (2 if sov else 0.35) if ward else 1
  hit=(p['atk']+p['ed'])*100/(100+1.5*df)*m
  hits=T/hit; secs=hits*p['swing']
  bh=max(atk*1.0*100/(100+1.5*p['def']), 0.10*p['hp']); arm=atk*100/(100+1.5*p['def'])
  return dict(boss=nm,T=round(T),hit=round(hit),hits=round(hits),secs=round(secs),bossHit=round(bh),armorOnly=round(arm,1),hitsToFall=round(p['hp']/bh,1))
res={}
for k in o:
  res[k]=[row(o[k],b) for b in B]
  print(k)
  for r in res[k]: print('  ',r)
json.dump(res,open(os.path.join(H,'r171_bal_ttk.json'),'w'),indent=1)
