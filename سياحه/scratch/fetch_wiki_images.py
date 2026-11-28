import urllib.request
import urllib.parse
import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

queries = {
    "wadi_shab": "Wadi Shab Oman",
    "wadi_darbat": "Wadi Darbat Salalah",
    "wadi_bani_khalid": "Wadi Bani Khalid Oman",
    "wadi_tiwi": "Wadi Tiwi Oman",
    "wadi_dayqah": "Wadi Dayqah Dam",
    "snake_gorge": "Snake Gorge Oman",
    "wadi_hawqayn": "Wadi Al Hawqayn Oman",
    "al_hoota": "Al Hoota Cave Oman",
    "majlis_jinn": "Majlis al Jinn",
    "tawi_atair": "Tawi Atair sinkhole",
    "bimmah_sinkhole": "Bimmah Sinkhole",
    "grand_mosque": "Sultan Qaboos Grand Mosque",
    "mutrah": "Mutrah Corniche",
    "al_alam": "Al Alam Palace Muscat",
    "opera_house": "Royal Opera House Muscat",
    "nizwa_fort": "Nizwa Fort",
    "bahla_fort": "Bahla Fort",
    "jebel_shams": "Jebel Shams Oman",
    "jebel_akhdar": "Jebel Akhdar Oman",
    "misfat": "Misfat al Abriyeen",
    "bilad_sayt": "Bilad Sayt",
    "wahiba_sands": "Wahiba Sands",
    "ras_jinz": "Ras al Jinz green turtle",
    "musandam": "Musandam fjords dhow",
    "khor_najd": "Khor Najd Musandam",
    "mughsail": "Mughsail Beach blowholes",
    "haffa_souq": "Frankincense Salalah souq",
    "wadi_dawkah": "Wadi Dawkah frankincense",
    "al_baleed": "Al-Baleed Archaeological Park",
    "salalah_farms": "Salalah coconut palms",
    "sur_dhow": "Sur Oman dhow shipyard",
    "nakhal_fort": "Nakhal Fort Oman",
    "ibri_fort": "Ibri Fort Oman"
}

def search_wiki(q):
    url = f'https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch={urllib.parse.quote(q)}&gsrnamespace=6&prop=imageinfo&iiprop=url&format=json&gsrlimit=2'
    req = urllib.request.Request(url, headers={'User-Agent': 'OmanTourismApp/1.0 (info@jom-tourism.om)'})
    try:
        res = urllib.request.urlopen(req, timeout=10)
        data = json.loads(res.read())
        if 'query' in data and 'pages' in data['query']:
            for p in data['query']['pages'].values():
                if 'imageinfo' in p and p['imageinfo']:
                    raw_url = p['imageinfo'][0]['url']
                    # clean query params if needed
                    clean_url = raw_url.split('?')[0]
                    return clean_url
    except Exception as e:
        print(f"Error for {q}: {e}")
    return None

results = {}
for key, q in queries.items():
    img = search_wiki(q)
    results[key] = img
    print(f"{key}: {img}")

with open('scratch/wiki_images.json', 'w', encoding='utf-8') as f:
    json.dump(results, f, ensure_ascii=False, indent=2)
print("Saved to scratch/wiki_images.json")
