from PIL import Image, ImageDraw, ImageFilter
from pathlib import Path
source=Image.open('C:/Users/Addiztech/Downloads/Confident Business Portrait Cutout.png').convert('RGB')
candidate=Image.new('L',source.size)
candidate.putdata([255 if min(rgb)>175 and max(rgb)-min(rgb)<20 else 0 for rgb in source.getdata()])
ImageDraw.floodfill(candidate,(0,0),128,thresh=0)
alpha=candidate.point(lambda x:0 if x==128 else 255).filter(ImageFilter.GaussianBlur(.45))
cutout=source.convert('RGBA');cutout.putalpha(alpha)
folder=Path('public/portrait-candidates');folder.mkdir(exist_ok=True)
cutout.save(folder/'waseem-hair-edit.png')
preview=Image.new('RGBA',cutout.size,'#051F20');preview.alpha_composite(cutout)
preview.convert('RGB').resize((512,768)).save('out/portrait-candidate-preview.jpg',quality=94)
print('Prepared candidate only. Current video portrait references are unchanged.')
print('Output alpha extrema:',alpha.getextrema())
