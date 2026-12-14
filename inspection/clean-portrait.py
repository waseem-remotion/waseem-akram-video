# Remove residual pale green pixels from the reference portrait background.
from PIL import Image
im=Image.open('public/reference-assets/portrait.png').convert('RGBA')
pixels=im.load()
for y in range(im.height):
    for x in range(im.width):
        r,g,b,a=pixels[x,y]
        if a and r>55 and g>r*1.025 and g>b*1.08:
            pixels[x,y]=(r,g,b,0)
im.save('public/reference-assets/portrait.png')
