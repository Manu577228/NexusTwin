import math
OB,GR,TG,IV,PW,CR,SR="#101010","#323232","#777777","#F5F3ED","#FAF9F6","#B91F2C","#E1262F"
SER="'Bodoni Moda','Playfair Display',Georgia,'Times New Roman',serif"
SAN="'Helvetica Neue',Helvetica,Arial,sans-serif"
MON="'IBM Plex Mono','JetBrains Mono','Courier New',monospace"

# ---------- HERO ----------
W,H=1200,560
nodes={"GW":(650,300),"PAY":(770,300),"A":(890,215),"B":(890,385),"C":(1010,215),"D":(1010,385),"E":(1120,300)}
lab={"GW":"GW","PAY":"PAY-101","A":"A","B":"B","C":"C","D":"D","E":"E"}
edges=[("GW","PAY"),("PAY","A"),("PAY","B"),("A","C"),("A","D"),("B","C"),("B","D"),("C","E"),("D","E")]
R=15
o=[]
o.append(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img" aria-labelledby="t d"><title id="t">NexusTwin — Break the simulation. Not the organization.</title><desc id="d">Editorial cover: a seven-node directed dependency graph with a crimson disruption path from PAY-101 to five downstream nodes; an upstream gateway node stays gray.</desc>')
o.append(f'<defs><marker id="nx-ar-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill="{CR}"/></marker><marker id="nx-ar-gray" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L10,5 L0,10 z" fill="{TG}"/></marker></defs>')
o.append(f'<rect width="{W}" height="{H}" fill="{IV}"/>')
# grid
for x in range(0,W+1,100): o.append(f'<line x1="{x}" y1="0" x2="{x}" y2="{H}" stroke="#101010" stroke-opacity="0.07" stroke-width="1"/>')
for y in range(0,H+1,100): o.append(f'<line x1="0" y1="{y}" x2="{W}" y2="{y}" stroke="#101010" stroke-opacity="0.07" stroke-width="1"/>')
o.append(f'<rect x="0" y="0" width="{W}" height="14" fill="{OB}"/><rect x="0" y="0" width="120" height="14" fill="{CR}"/>')
o.append(f'<text x="48" y="58" font-family="{MON}" font-size="12" letter-spacing="2.4" fill="{GR}">NEXUS / COVER / FIG. 00</text>')
o.append(f'<text x="{W-48}" y="58" text-anchor="end" font-family="{MON}" font-size="12" letter-spacing="2.4" fill="{GR}">ATLASSIAN FORGE · CODEGEIST 2026</text>')
o.append(f'<line x1="48" y1="74" x2="{W-48}" y2="74" stroke="{OB}" stroke-width="1.5"/>')
# wordmark
o.append(f'<text x="44" y="236" font-family="{SER}" font-size="104" font-weight="700" letter-spacing="-2" fill="{OB}">Nexus</text>')
o.append(f'<text x="44" y="336" font-family="{SER}" font-size="104" font-style="italic" font-weight="400" letter-spacing="-2" fill="{CR}">Twin</text>')
o.append(f'<line x1="48" y1="372" x2="108" y2="372" stroke="{CR}" stroke-width="4"/>')
o.append(f'<text x="48" y="408" font-family="{SAN}" font-size="19" font-weight="700" letter-spacing="3.2" fill="{OB}">ORGANIZATIONAL RESILIENCE</text>')
o.append(f'<text x="48" y="434" font-family="{SAN}" font-size="19" font-weight="700" letter-spacing="3.2" fill="{OB}">INTELLIGENCE</text>')
o.append(f'<text x="48" y="478" font-family="{SER}" font-size="22" font-style="italic" fill="{GR}">Break the simulation. Not the organization.</text>')
# right: annotation
o.append(f'<text x="620" y="120" font-family="{MON}" font-size="11" letter-spacing="2" fill="{TG}">FIG. 00 — SCHEMATIC DEPENDENCY TOPOLOGY (ILLUSTRATIVE)</text>')
o.append(f'<line x1="620" y1="132" x2="{W-48}" y2="132" stroke="{GR}" stroke-width="1"/>')
# edges
def pt(a,b):
    (x1,y1),(x2,y2)=nodes[a],nodes[b]
    d=math.hypot(x2-x1,y2-y1);ux,uy=(x2-x1)/d,(y2-y1)/d
    return x1+ux*(R+3),y1+uy*(R+3),x2-ux*(R+5),y2-uy*(R+5)
for a,b in edges:
    red = a!="GW"
    x1,y1,x2,y2=pt(a,b)
    c,w,m=(CR,2.4,"nx-ar-red") if red else (TG,1.6,"nx-ar-gray")
    dash='' if red else ' stroke-dasharray="5 4"'
    o.append(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{c}" stroke-width="{w}"{dash} marker-end="url(#{m})"/>')
for k,(x,y) in nodes.items():
    if k=="GW": o.append(f'<circle cx="{x}" cy="{y}" r="{R}" fill="{IV}" stroke="{TG}" stroke-width="2"/>')
    elif k=="PAY": o.append(f'<circle cx="{x}" cy="{y}" r="{R+4}" fill="{CR}" stroke="{OB}" stroke-width="2"/><circle cx="{x}" cy="{y}" r="{R+14}" fill="none" stroke="{SR}" stroke-width="1" stroke-dasharray="2 4"/>')
    else: o.append(f'<circle cx="{x}" cy="{y}" r="{R}" fill="{PW}" stroke="{CR}" stroke-width="2.4"/>')
    ty = y+R+30 if k in("GW","PAY","B","D") else y-R-14
    if k=="PAY": ty=y+R+36
    o.append(f'<text x="{x}" y="{ty}" text-anchor="middle" font-family="{MON}" font-size="12" font-weight="700" fill="{OB if k!="GW" else TG}">{lab[k]}</text>')
# legend
ly=480
o.append(f'<line x1="620" y1="{ly-24}" x2="{W-48}" y2="{ly-24}" stroke="{GR}" stroke-width="1"/>')
o.append(f'<line x1="620" y1="{ly}" x2="660" y2="{ly}" stroke="{CR}" stroke-width="2.4" marker-end="url(#nx-ar-red)"/><text x="672" y="{ly+4}" font-family="{MON}" font-size="11" fill="{GR}">modeled reachability</text>')
o.append(f'<line x1="860" y1="{ly}" x2="900" y2="{ly}" stroke="{TG}" stroke-width="1.6" stroke-dasharray="5 4" marker-end="url(#nx-ar-gray)"/><text x="912" y="{ly+4}" font-family="{MON}" font-size="11" fill="{GR}">unaffected upstream</text>')
o.append(f'<text x="620" y="{ly+30}" font-family="{MON}" font-size="11" fill="{TG}">arrows: prerequisite → dependent · not a failure prediction</text>')
o.append(f'<line x1="48" y1="{H-40}" x2="{W-48}" y2="{H-40}" stroke="{OB}" stroke-width="1.5"/>')
o.append(f'<text x="48" y="{H-16}" font-family="{MON}" font-size="11" letter-spacing="2" fill="{GR}">MANU BHARADWAJ</text>')
o.append(f'<text x="{W-48}" y="{H-16}" text-anchor="end" font-family="{MON}" font-size="11" letter-spacing="2" fill="{GR}">BFS · KAHN · MONTE CARLO · BOUNDED SEARCH</text>')
o.append('</svg>')
open("docs/assets/dossier/hero.svg","w").write("\n".join(o))

# ---------- CHAPTER MARKERS ----------
secs=[("01","The Thesis","Premise"),("02","Technology Stack","Materials"),("03","Installation","Deployment"),("04","Experience in 90 Seconds","Walkthrough"),("05","The Intelligence Loop","Propagation"),("06","Algorithmic Engineering","Computational core"),("07","System Architecture","Boundaries"),("08","Atlassian Rovo","Conversational layer"),("09","Security and Evidence","Verification"),("10","Repository Map","Source tree"),("11","Limitations and Credits","Honesty")]
for n,t,s in secs:
    w,h=1200,120
    x=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" aria-label="Chapter {int(n)}: {t}"><title>Chapter {int(n)}: {t}</title>']
    x.append(f'<rect width="{w}" height="{h}" fill="{IV}"/>')
    x.append(f'<line x1="0" y1="10" x2="{w}" y2="10" stroke="{OB}" stroke-width="3"/><rect x="0" y="8" width="96" height="6" fill="{CR}"/>')
    x.append(f'<text x="20" y="96" font-family="{SER}" font-size="84" font-weight="700" fill="{CR}">{n}</text>')
    x.append(f'<line x1="190" y1="44" x2="190" y2="100" stroke="{OB}" stroke-width="1.5"/>')
    x.append(f'<text x="212" y="62" font-family="{MON}" font-size="11" letter-spacing="2.4" fill="{TG}">NEXUS / CHAPTER {n} / {s.upper()}</text>')
    x.append(f'<text x="210" y="98" font-family="{SER}" font-size="40" font-style="italic" fill="{OB}">{t}</text>')
    x.append(f'<text x="{w-20}" y="62" text-anchor="end" font-family="{MON}" font-size="11" letter-spacing="2.4" fill="{TG}">FIG. {n}</text>')
    x.append('</svg>')
    open(f"docs/assets/dossier/sec-{n}.svg","w").write("\n".join(x))

# ---------- NOTE ----------
open("docs/assets/dossier/note.svg","w").write(f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 160" width="1200" height="160" role="img" aria-label="A verified decision is only as strong as the assumptions it was tested against."><title>A verified decision is only as strong as the assumptions it was tested against.</title><rect width="1200" height="160" fill="{OB}"/><rect x="0" y="0" width="8" height="160" fill="{SR}"/><text x="48" y="66" font-family="{MON}" font-size="11" letter-spacing="2.4" fill="{TG}">RESEARCH NOTE / 001</text><text x="48" y="112" font-family="{SER}" font-size="34" font-style="italic" fill="{IV}">A verified decision is only as strong as the assumptions it was tested against.</text></svg>''')
