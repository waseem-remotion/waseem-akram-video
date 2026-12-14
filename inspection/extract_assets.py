from PIL import Image, ImageDraw, ImageFilter
from pathlib import Path
out=Path('public/reference-assets'); out.mkdir(exist_ok=True)
im=Image.open('inspection/grid.png')
rects=[(38,187,155,397),(166,188,282,398),(294,187,411,398),(420,187,539,398),(166,407,282,617),(294,407,411,617),(38,626,155,837),(166,626,282,837),(294,626,411,837),(420,626,539,837)]
for i,box in enumerate(rects): im.crop(box).save(out/f'portfolio-{i+1}.png')
im=Image.open('inspection/green.png').convert('RGBA')
points=[(282,333),(326,335),(354,348),(367,377),(365,423),(358,467),(343,498),(345,530),(379,548),(435,573),(456,610),(462,666),(480,725),(497,760),(501,798),(488,817),(467,826),(444,812),(428,800),(443,1024),(140,1024),(151,928),(152,900),(131,895),(102,877),(86,850),(80,826),(85,790),(100,743),(112,680),(123,624),(142,588),(181,566),(229,548),(241,526),(239,495),(229,464),(225,416),(231,372),(247,346)]
mask=Image.new('L',im.size); ImageDraw.Draw(mask).polygon(points,fill=255)
mask=mask.filter(ImageFilter.GaussianBlur(.65)); im.putalpha(mask)
im.crop((70,325,510,1024)).save(out/'portrait.png')
