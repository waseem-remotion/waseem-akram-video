from pathlib import Path
import re
palette={
'#b0f424':'#DAF1DE','#a3e635':'#20836F',
'#a6ea28':'#20836F','#a5ed29':'#20836F','#a9df35':'#20836F','#b1f322':'#20836F','#9abf24':'#20836F','#9cce25':'#20836F','#aeea24':'#20836F','#9ec823':'#20836F','#9bce27':'#20836F','#80b52b':'#20836F','#8cc72b':'#20836F',
'#051F20':'#051F20',
'#030504':'#051F20','#030604':'#051F20','#030603':'#051F20','#040504':'#051F20','#040703':'#051F20','#020402':'#051F20','#08090a':'#051F20',
'#132019':'#0B2D26','#0b160f':'#0B2D26','#101910':'#0B2D26','#07110b':'#0B2D26','#0b1415':'#0B2D26','#101710':'#0B2D26','#111711':'#0B2D26','#0e1713':'#0B2D26','#07130e':'#0B2D26','#101a13':'#0B2D26','#0a1210':'#0B2D26','#08120e':'#0B2D26','#19281d':'#165039','#15200f':'#0B2D26',
'#283930':'#165039','#26382c':'#165039','#30432e':'#165039','#24402c':'#165039','#27372a':'#165039','#436037':'#20836F','#667f4b':'#20836F','#779637':'#20836F','#34451a':'#165039','#080d07':'#051F20',
'#e8e8df':'#C8E2D6','#eeeee8':'#DAF1DE','#e0e9df':'#DAF1DE','#e0e9d9':'#DAF1DE','#e7eee1':'#DAF1DE','#f5f7f3':'#C8E2D6','#d8e0c6':'#C8E2D6','#dce5d6':'#C8E2D6','#c9e8ab':'#C8E2D6','#d7e3d2':'#DAF1DE',
'#a8ba9b':'#C8E2D6','#617657':'#20836F','#9aaf8e':'#C8E2D6','#bacab0':'#C8E2D6','#8fbd7d':'#C8E2D6','#87998a':'#C8E2D6','#cde2b8':'#DAF1DE','#465d50':'#20836F','#a0bc9b':'#C8E2D6','#a3b898':'#C8E2D6','#8ba58c':'#C8E2D6','#8fd2bd':'#C8E2D6','#67775c':'#20836F','#6a7564':'#20836F',
'#bb9af7':'#C8E2D6','#7dcfff':'#DAF1DE','#eac884':'#C8E2D6','#b0d886':'#20836F','#8a9a8e':'#C8E2D6',
'#101506':'#051F20','#567b09':'#165039','#65714c':'#051F20','#121712':'#051F20','#1a2b05':'#DAF1DE',
'#61dafb':'#DAF1DE','#55a7ee':'#C8E2D6','#83cc6d':'#C8E2D6','#4ac9de':'#DAF1DE','#78a6ce':'#C8E2D6','#4eacdf':'#DAF1DE','#6ac777':'#C8E2D6',
'#444a46':'#20836F','#171a18':'#0B2D26','#57604c':'#165039',
}
def replace(m):
    h=m.group(0)
    if h.lower()=='#fff': return '#DAF1DE'
    if h.lower()=='#000': return '#051F20'
    if len(h)==5 and h[:4].lower()=='#000': return '#051F20'+h[-1]*2
    if len(h) in (7,9): return palette.get(h[:7].lower(),h[:7])+h[7:]
    return h
for file in Path('src').rglob('*.tsx'):
    text=file.read_text(encoding='utf-8')
    text=re.sub(r'#[0-9a-fA-F]{3,8}\b',replace,text)
    text=text.replace('rgba(163, 230, 53, 0.4)','rgba(32, 131, 111, 0.4)')
    text=text.replace('rgba(255, 255, 255, 0.04)','rgba(200, 226, 214, 0.05)')
    text=text.replace('// Vibrant neon lime / green from original','// Waseem Akram brand emerald')
    file.write_text(text,encoding='utf-8')
