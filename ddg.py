import urllib.request
import re
import json

url = "https://html.duckduckgo.com/html/?q=living+room+interior+design+high+res+filetype:jpg"
req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"})
try:
    html = urllib.request.urlopen(req).read().decode("utf-8")
    for match in re.findall(r'vqd=([\d-]+)', html):
        vqd = match
        break
    else:
        print("No vqd found")
        exit()

    search_url = f"https://duckduckgo.com/i.js?q=living+room+interior+design+high+res+filetype:jpg&vqd={vqd}&p=1"
    req2 = urllib.request.Request(search_url, headers={"User-Agent": "Mozilla/5.0"})
    res2 = urllib.request.urlopen(req2).read().decode("utf-8")
    data = json.loads(res2)
    for img in data["results"][:5]:
        print(img["image"])
except Exception as e:
    print(e)
