import urllib.request
import os
import ssl

ssl._create_default_https_context = ssl._create_unverified_context

images = {
  "babe_ruth.jpg": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Babe_Ruth_1920.jpg/800px-Babe_Ruth_1920.jpg",
  "jackie_robinson.jpg": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Jackie_Robinson%2C_Brooklyn_Dodgers%2C_1954.jpg/800px-Jackie_Robinson%2C_Brooklyn_Dodgers%2C_1954.jpg",
  "roberto_clemente.jpg": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Roberto_Clemente_1966.jpg/800px-Roberto_Clemente_1966.jpg",
  "lou_gehrig.jpg": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Lou_Gehrig_1939.jpg/800px-Lou_Gehrig_1939.jpg",
  "willie_mays.jpg": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Willie_Mays_1954.jpg/800px-Willie_Mays_1954.jpg",
  "hank_aaron.jpg": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Hank_Aaron_1974.jpg/800px-Hank_Aaron_1974.jpg"
}

os.makedirs("img", exist_ok=True)

for name, url in images.items():
    print(f"Downloading {name}...")
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        with urllib.request.urlopen(req) as response:
            with open(f"img/{name}", "wb") as f:
                f.write(response.read())
        print(f"Success: {name}")
    except Exception as e:
        print(f"Error downloading {name}: {e}")

print("All done!")
