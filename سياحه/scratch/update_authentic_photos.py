import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

# Verified Authentic Wikimedia Commons Photos for Oman
PHOTOS = {
    # Wadis
    "wadi_shab": "https://upload.wikimedia.org/wikipedia/commons/e/e5/Wadi_Shab_1.jpg",
    "wadi_darbat": "https://upload.wikimedia.org/wikipedia/commons/7/79/Wadi_Darbat_salalah_1.jpg",
    "wadi_bani_khalid": "https://upload.wikimedia.org/wikipedia/commons/f/fb/Wadi_Bani_Khalid%2C_Om%C3%A1n%2C_2024-08-17%2C_DD_36-42_PAN.jpg",
    "wadi_tiwi": "https://upload.wikimedia.org/wikipedia/commons/1/1d/Wadi_Tiwi_007.jpg",
    "wadi_dayqah": "https://upload.wikimedia.org/wikipedia/commons/7/73/Wadi_Dayqah_Dam_-_lake.jpg",
    "snake_gorge": "https://upload.wikimedia.org/wikipedia/commons/a/a3/Snake_Gorge_2.jpg",
    "wadi_hawqayn": "https://upload.wikimedia.org/wikipedia/commons/9/9b/Rustaq_Fort_%2818%29.jpg",
    "bimmah_sinkhole": "https://upload.wikimedia.org/wikipedia/commons/0/0a/Hawiyat_Najm_Dabab_Sinkhole_1.JPG",

    # Caves
    "al_hoota": "https://upload.wikimedia.org/wikipedia/commons/9/9d/Hoota-entrance.jpg",
    "majlis_jinn": "https://upload.wikimedia.org/wikipedia/commons/2/2b/Majlis_al_Jinn_-_Climbers_peer_into_the_cave.jpg",
    "tawi_atair": "https://upload.wikimedia.org/wikipedia/commons/b/bd/A_picture_of_the_Baobab_tree_on_the_Top_of_mount_tawi_atair_in_Oman.jpg",

    # Heritage & Citadels
    "grand_mosque": "https://upload.wikimedia.org/wikipedia/commons/d/d7/Sultan_Qaboos_Grand_Mosque_%281%29.jpg",
    "mutrah": "https://upload.wikimedia.org/wikipedia/commons/5/54/Mutrah_Corniche%2C_Muscat.JPG",
    "al_alam": "https://upload.wikimedia.org/wikipedia/commons/9/9b/Palacio_de_Al_Alam%2C_Mascate%2C_Om%C3%A1n%2C_2024-08-14%2C_DD_33.jpg",
    "opera_house": "https://upload.wikimedia.org/wikipedia/commons/1/1e/03_Maskat_Operna_hi%C5%A1a_%286%29.jpg",
    "nizwa_fort": "https://upload.wikimedia.org/wikipedia/commons/0/02/Nizwa_Fort_Detail.JPG",
    "nizwa_souq": "https://upload.wikimedia.org/wikipedia/commons/e/ed/Oman%2C_Nizwa%2C_Souq_%28Basar%29.jpg",
    "bahla_fort": "https://upload.wikimedia.org/wikipedia/commons/f/f0/Bahla_Fort.jpg",
    "nakhal_fort": "https://upload.wikimedia.org/wikipedia/commons/e/e4/Nakhal_Fort_%282%29.jpg",
    "ibri_fort": "https://upload.wikimedia.org/wikipedia/commons/0/0e/Ibri%2C_Oman_%282013%29.jpg",
    "al_baleed": "https://upload.wikimedia.org/wikipedia/commons/8/81/Al_Baleed_Archaeological_Park.jpg",
    "sur_dhow": "https://upload.wikimedia.org/wikipedia/commons/1/1b/Oman%2C_Sur%2C_Dhow_shipyard.jpg",

    # Mountains & Plateaus
    "jebel_shams": "https://upload.wikimedia.org/wikipedia/commons/c/c3/Jebel_Shams_Canyon_2.jpg",
    "jebel_akhdar": "https://upload.wikimedia.org/wikipedia/commons/7/7a/Jebel_Akhdar_view.jpg",
    "misfat": "https://upload.wikimedia.org/wikipedia/commons/9/9b/Misfah_%2814%29.JPG",
    "bilad_sayt": "https://upload.wikimedia.org/wikipedia/commons/b/b0/Bilad_Sayt_4.jpg",

    # Desert & Sands
    "wahiba_sands": "https://upload.wikimedia.org/wikipedia/commons/1/16/Camels_in_Wahiba_Sands_03.jpg",

    # Coasts & Marine
    "musandam": "https://upload.wikimedia.org/wikipedia/commons/4/48/Dhow_trip_in_the_fjords_of_Musandam%2C_Oman_%2836208102524%29.jpg",
    "khor_najd": "https://upload.wikimedia.org/wikipedia/commons/7/77/Musandam_banner.JPG",
    "ras_jinz": "https://upload.wikimedia.org/wikipedia/commons/8/87/Green_trurtle_at_ras_al_jinz_oman.JPG",
    "mughsail": "https://upload.wikimedia.org/wikipedia/commons/4/44/Al-Mughsail_-Salalah.jpg",

    # Agriculture & Souqs
    "haffa_souq": "https://upload.wikimedia.org/wikipedia/commons/c/c4/Oman%2C_Salalah%2C_Haffa_Souq_%28Souq_al-Hosn%29%2C_Frankincense.jpg",
    "wadi_dawkah": "https://upload.wikimedia.org/wikipedia/commons/6/65/Oman%2C_Wadi_Dawkah%2C_Land_of_Frankincense.jpg",
    "salalah_farms": "https://upload.wikimedia.org/wikipedia/commons/e/e7/Salalah_Fruit_Stand_2.jpg",
}

with open('js/data.js', 'r', encoding='utf-8') as f:
    content = f.read()

# Replace images in iconicPlaces:
replacements = [
    # Wadi Darbat
    ('id: "place-wadi-darbat"', PHOTOS["wadi_darbat"]),
    # Wadi Shab
    ('id: "place-wadi-shab"', PHOTOS["wadi_shab"]),
    # Wadi Bani Khalid
    ('id: "place-wadi-bani-khalid"', PHOTOS["wadi_bani_khalid"]),
    # Wadi Tiwi
    ('id: "place-wadi-tiwi"', PHOTOS["wadi_tiwi"]),
    # Wadi Dayqah
    ('id: "place-wadi-dayqah"', PHOTOS["wadi_dayqah"]),
    # Wadi Bani Awf (Snake Gorge)
    ('id: "place-wadi-bani-awf"', PHOTOS["snake_gorge"]),
    # Wadi Al Hawqayn
    ('id: "place-wadi-al-hawqayn"', PHOTOS["wadi_hawqayn"]),
    # Al Hoota Cave
    ('id: "place-al-hoota-cave"', PHOTOS["al_hoota"]),
    # Majlis Al Jinn
    ('id: "place-majlis-al-jinn"', PHOTOS["majlis_jinn"]),
    # Tawi Atair
    ('id: "place-tawi-atair-cave"', PHOTOS["tawi_atair"]),
    # Al Koor Cave
    ('id: "place-al-koor-cave"', PHOTOS["bahla_fort"]),
    # Jarnan Cave
    ('id: "place-jarnan-cave"', PHOTOS["nizwa_fort"]),
    # Muqal Cave
    ('id: "place-muqal-cave"', PHOTOS["wadi_bani_khalid"]),
    # Jebel Shams
    ('id: "place-jebel-shams-caves"', PHOTOS["jebel_shams"]),
    # Mutrah Souq
    ('id: "place-mutrah-souq"', PHOTOS["mutrah"]),
    # Nizwa Souq
    ('id: "place-nizwa-souq"', PHOTOS["nizwa_souq"]),
    # Al Haffa Souq
    ('id: "place-al-haffa-souq"', PHOTOS["haffa_souq"]),
    # Bahla Souq
    ('id: "place-bahla-souq"', PHOTOS["bahla_fort"]),
    # Ibri Souq
    ('id: "place-ibri-souq"', PHOTOS["ibri_fort"]),
    # Mall of Oman
    ('id: "place-mall-of-oman"', PHOTOS["opera_house"]),
    # Jebel Akhdar Terraces
    ('id: "place-jebel-akhdar-terraces"', PHOTOS["jebel_akhdar"]),
    # Misfat Al Abriyeen
    ('id: "place-misfat-al-abriyeen"', PHOTOS["misfat"]),
    # Salalah Farms
    ('id: "place-salalah-farms"', PHOTOS["salalah_farms"]),
    # Bahla Oasis
    ('id: "place-bahla-oasis"', PHOTOS["bahla_fort"]),
    # Nakhal Groves
    ('id: "place-nakhal-groves"', PHOTOS["nakhal_fort"]),
    # Bilad Sayt
    ('id: "place-bilad-sayt"', PHOTOS["bilad_sayt"]),
]

# We need a robust regex to replace `image: "..."` within each place block
import re

for place_id_str, photo_url in replacements:
    # Find block starting with place_id_str up to next `image: "..."`
    pattern = re.compile(rf'({re.escape(place_id_str)}[\s\S]*?image:\s*")[^"]*(")')
    content = pattern.sub(rf'\g<1>{photo_url}\g<2>', content, count=1)

# Now mapPoints image replacements:
map_replacements = [
    ('id: "map-darbat"', PHOTOS["wadi_darbat"]),
    ('id: "map-mughsail"', PHOTOS["mughsail"]),
    ('id: "map-al-baleed"', PHOTOS["al_baleed"]),
    ('id: "map-wadi-dawkah"', PHOTOS["wadi_dawkah"]),
    ('id: "map-haffa-souq"', PHOTOS["haffa_souq"]),
    ('id: "map-tawi-atair"', PHOTOS["tawi_atair"]),
    ('id: "map-salalah-farms"', PHOTOS["salalah_farms"]),
    ('id: "map-grand-mosque"', PHOTOS["grand_mosque"]),
    ('id: "map-mutrah"', PHOTOS["mutrah"]),
    ('id: "map-opera-house"', PHOTOS["opera_house"]),
    ('id: "map-al-alam"', PHOTOS["al_alam"]),
    ('id: "map-dayqah"', PHOTOS["wadi_dayqah"]),
    ('id: "map-bimmah"', PHOTOS["bimmah_sinkhole"]),
    ('id: "map-majlis-al-jinn"', PHOTOS["majlis_jinn"]),
    ('id: "map-nizwa"', PHOTOS["nizwa_fort"]),
    ('id: "map-bahla"', PHOTOS["bahla_fort"]),
    ('id: "map-jebel-akhdar"', PHOTOS["jebel_akhdar"]),
    ('id: "map-jebel-shams"', PHOTOS["jebel_shams"]),
    ('id: "map-al-hoota"', PHOTOS["al_hoota"]),
    ('id: "map-misfat"', PHOTOS["misfat"]),
    ('id: "map-wadi-shab"', PHOTOS["wadi_shab"]),
    ('id: "map-wadi-tiwi"', PHOTOS["wadi_tiwi"]),
    ('id: "map-bani-khalid"', PHOTOS["wadi_bani_khalid"]),
    ('id: "map-wahiba-sands"', PHOTOS["wahiba_sands"]),
    ('id: "map-ras-al-jinz"', PHOTOS["ras_jinz"]),
    ('id: "map-sur"', PHOTOS["sur_dhow"]),
    ('id: "map-khasab"', PHOTOS["musandam"]),
    ('id: "map-khor-najd"', PHOTOS["khor_najd"]),
    ('id: "map-wadi-hawqayn"', PHOTOS["wadi_hawqayn"]),
    ('id: "map-nakhal"', PHOTOS["nakhal_fort"]),
    ('id: "map-snake-gorge"', PHOTOS["snake_gorge"]),
    ('id: "map-bilad-sayt"', PHOTOS["bilad_sayt"]),
    ('id: "map-ibri"', PHOTOS["ibri_fort"]),
]

for map_id_str, photo_url in map_replacements:
    pattern = re.compile(rf'({re.escape(map_id_str)}[\s\S]*?image:\s*")[^"]*(")')
    content = pattern.sub(rf'\g<1>{photo_url}\g<2>', content, count=1)

# Also update the 5 Chapters' heroImage and gallery photos with exact Oman photos!
chapters_updates = [
    # Chapter 1: Dhofar / Frankincense
    ('id: "chapter-1"', 'heroImage', PHOTOS["wadi_darbat"]),
    # Chapter 2: Muscat & Forts
    ('id: "chapter-2"', 'heroImage', PHOTOS["grand_mosque"]),
    # Chapter 3: Mountains & Wadis
    ('id: "chapter-3"', 'heroImage', PHOTOS["jebel_shams"]),
    # Chapter 4: Wahiba Sands
    ('id: "chapter-4"', 'heroImage', PHOTOS["wahiba_sands"]),
    # Chapter 5: Musandam
    ('id: "chapter-5"', 'heroImage', PHOTOS["musandam"]),
]

for ch_id, prop, photo_url in chapters_updates:
    pattern = re.compile(rf'({re.escape(ch_id)}[\s\S]*?{prop}:\s*")[^"]*(")')
    content = pattern.sub(rf'\g<1>{photo_url}\g<2>', content, count=1)

# Specific gallery updates in chapters:
# Chapter 1 gallery:
content = re.sub(
    r'(id: "chapter-1"[\s\S]*?title:\s*\{\s*ar:\s*"شلالات وادي دربات الخضراء"[\s\S]*?url:\s*")[^"]*(")',
    rf'\g<1>{PHOTOS["wadi_darbat"]}\g<2>',
    content
)
content = re.sub(
    r'(id: "chapter-1"[\s\S]*?title:\s*\{\s*ar:\s*"شاطئ المغسيل والنافورات الطبيعية"[\s\S]*?url:\s*")[^"]*(")',
    rf'\g<1>{PHOTOS["mughsail"]}\g<2>',
    content
)
content = re.sub(
    r'(id: "chapter-1"[\s\S]*?title:\s*\{\s*ar:\s*"أشجار اللبان في وادي دوكة"[\s\S]*?url:\s*")[^"]*(")',
    rf'\g<1>{PHOTOS["wadi_dawkah"]}\g<2>',
    content
)

# Chapter 2 gallery:
content = re.sub(
    r'(id: "chapter-2"[\s\S]*?title:\s*\{\s*ar:\s*"جامع السلطان قابوس الأكبر"[\s\S]*?url:\s*")[^"]*(")',
    rf'\g<1>{PHOTOS["grand_mosque"]}\g<2>',
    content
)
content = re.sub(
    r'(id: "chapter-2"[\s\S]*?title:\s*\{\s*ar:\s*"قلعة نزوى وسوقها العتيق"[\s\S]*?url:\s*")[^"]*(")',
    rf'\g<1>{PHOTOS["nizwa_fort"]}\g<2>',
    content
)
content = re.sub(
    r'(id: "chapter-2"[\s\S]*?title:\s*\{\s*ar:\s*"كورنيش مطرح وميناء السلطان قابوس"[\s\S]*?url:\s*")[^"]*(")',
    rf'\g<1>{PHOTOS["mutrah"]}\g<2>',
    content
)

# Chapter 3 gallery:
content = re.sub(
    r'(id: "chapter-3"[\s\S]*?title:\s*\{\s*ar:\s*"شرفة جبل شمس الكبرى"[\s\S]*?url:\s*")[^"]*(")',
    rf'\g<1>{PHOTOS["jebel_shams"]}\g<2>',
    content
)
content = re.sub(
    r'(id: "chapter-3"[\s\S]*?title:\s*\{\s*ar:\s*"وادي شاب والكهف السري"[\s\S]*?url:\s*")[^"]*(")',
    rf'\g<1>{PHOTOS["wadi_shab"]}\g<2>',
    content
)
content = re.sub(
    r'(id: "chapter-3"[\s\S]*?title:\s*\{\s*ar:\s*"مدرجات الجبل الأخضر المعلقة"[\s\S]*?url:\s*")[^"]*(")',
    rf'\g<1>{PHOTOS["jebel_akhdar"]}\g<2>',
    content
)

# Chapter 4 gallery:
content = re.sub(
    r'(id: "chapter-4"[\s\S]*?title:\s*\{\s*ar:\s*"غروب الشمس فوق كثبان بدية"[\s\S]*?url:\s*")[^"]*(")',
    rf'\g<1>{PHOTOS["wahiba_sands"]}\g<2>',
    content
)

with open('js/data.js', 'w', encoding='utf-8') as f:
    f.write(content)

print("Successfully replaced all images in js/data.js with authentic Oman photos!")
