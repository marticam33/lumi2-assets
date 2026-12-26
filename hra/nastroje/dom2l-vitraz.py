# Vitráž a rám (ElevenLabs): python3 dom2l-vitraz.py vitraz.png ram.png img/dom2l
import sys
from PIL import Image
Image.open(sys.argv[1]).convert('RGB').resize((1000, 1000), Image.LANCZOS).save(f'{sys.argv[3]}/vitraz.webp', quality=88, method=5)
Image.open(sys.argv[2]).crop((276, 40, 1770, 1964)).resize((747, 962), Image.LANCZOS).save(f'{sys.argv[3]}/ram.webp', quality=90)
