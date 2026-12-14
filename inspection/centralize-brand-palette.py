from pathlib import Path
import re
keys={'051f20':'pine','0b2d26':'deepGreen','165039':'forest','20836f':'emerald','daf1de':'mint','c8e2d6':'softMint'}
def expression(h):
    key=keys.get(h[1:7].lower())
    if not key: return None
    token='brand.'+key
    return token if len(h)==7 else '`${'+token+'}'+h[7:]+'`'
def literal(m):
    text=m.group(0); content=text[1:-1]
    if re.fullmatch(r'#[0-9A-Fa-f]{6}(?:[0-9A-Fa-f]{2})?',content):
        return expression(content) or text
    if '#' not in content: return text
    changed=re.sub(r'#[0-9A-Fa-f]{6}(?:[0-9A-Fa-f]{2})?\b',lambda x:'${brand.'+keys[x[0][1:7].lower()]+'}'+x[0][7:] if x[0][1:7].lower() in keys else x[0],content)
    return '`'+changed+'`' if changed!=content else text
for file in Path('src').rglob('*.tsx'):
    text=file.read_text(encoding='utf-8')
    text=text.replace('"rgba(32, 131, 111, 0.4)"','"#20836F66"')
    # JSX attributes need expression braces rather than bare property references.
    text=re.sub(r'\b(fill|stroke|color)=(\"|\x27)(#[0-9a-fA-F]{6}(?:[0-9a-fA-F]{2})?)\2',lambda m:m[1]+'={'+expression(m[3])+'}' if expression(m[3]) else m[0],text)
    text=re.sub(r"'[^'\n]*'|\"[^\"\n]*\"",literal,text)
    text=text.replace('rgba(200, 226, 214, 0.05)','${brand.softMint}0d')
    if 'brand.' in text:
        rel='./theme' if file.parent==Path('src') else '../theme'
        text=f"import {{brand}} from '{rel}';\n"+text
    file.write_text(text,encoding='utf-8')
