import urllib.request
import re

url = "https://www.pexels.com/search/luxury%20living%20room/"
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
try:
    html = urllib.request.urlopen(req).read().decode('utf-8')
    images = re.findall(r'https://images.pexels.com/photos/\d+/pexels-photo-\d+\.jpeg', html)
    print(list(set(images))[:5])
except Exception as e:
    print(e)
