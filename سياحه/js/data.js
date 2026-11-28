/**
 * Oman Tourism - The Oman Cycle (دورة رحلة عُمان)
 * Bilingual Data (Arabic & English)
 */

const omanCycleData = {
  metadata: {
    siteTitle: {
      ar: "مشروع جُمْ — رحلة سلطنة عُمان",
      en: "JOM Project — The Oman Journey",
      fr: "Projet JOM — Voyage en Oman",
      de: "JOM-Projekt — Reise durch Oman",
      es: "Proyecto JOM — Viaje por Omán",
      ru: "Проект JOM — Путешествие по Оману",
      zh: "JOM 探索项目 — 阿曼苏丹国之旅"
    },
    tagline: {
      ar: "من أرض اللبان إلى قمم الجبال والشواطئ الفيروزية",
      en: "From the Land of Frankincense to Mountain Peaks & Azure Shores",
      fr: "De la terre de l'encens aux sommets des montagnes et rivages d'azur",
      de: "Vom Land des Weihrauchs zu Berggipfeln und azurblauen Küsten",
      es: "De la tierra del incienso a cumbres de montaña y costas turquesas",
      ru: "От земли ладана до горных вершин и лазурных берегов",
      zh: "从乳香圣地到崇山峻岭与蔚蓝海湾"
    },
    supportedLanguages: [
      { code: "ar", label: "العربية", dir: "rtl", name: "Arabic" },
      { code: "en", label: "English", dir: "ltr", name: "English" },
      { code: "fr", label: "Français", dir: "ltr", name: "French" },
      { code: "de", label: "Deutsch", dir: "ltr", name: "German" },
      { code: "es", label: "Español", dir: "ltr", name: "Spanish" },
      { code: "ru", label: "Русский", dir: "ltr", name: "Russian" },
      { code: "zh", label: "中文", dir: "ltr", name: "Chinese" }
    ],
    categories: [
      { id: "all", label: { ar: "جميع الفصول", en: "All Chapters", fr: "Tous les chapitres", de: "Alle Kapitel", es: "Todos los capítulos", ru: "Все главы", zh: "全部章节" } },
      { id: "nature", label: { ar: "طبيعة وشلالات", en: "Nature & Falls", fr: "Nature et cascades", de: "Natur & Wasserfälle", es: "Naturaleza y cascadas", ru: "Природа и водопады", zh: "自然与瀑布" } },
      { id: "heritage", label: { ar: "تاريخ وقلاع", en: "Heritage & Forts", fr: "Histoire et forts", de: "Geschichte & Festungen", es: "Historia y fortalezas", ru: "История и крепости", zh: "历史与城堡" } },
      { id: "mountain", label: { ar: "قمم وأودية", en: "Peaks & Canyons", fr: "Sommets et canyons", de: "Gipfel & Canyons", es: "Cumbres y cañones", ru: "Вершины и каньоны", zh: "山峰与峡谷" } },
      { id: "desert", label: { ar: "صحراء وفلك", en: "Desert & Stars", fr: "Désert et étoiles", de: "Wüste & Sterne", es: "Desierto y estrellas", ru: "Пустыня и звёзды", zh: "沙漠与星空" } },
      { id: "sea", label: { ar: "بحار ومضايق", en: "Fjords & Marine", fr: "Fjords et mer", de: "Fjorde & Meer", es: "Fiordos y costa", ru: "Фьорды и море", zh: "峡湾与海洋" } }
    ]
  },

  chapters: [
    {
      id: "chapter-1",
      number: "01",
      roman: "Chapter I",
      arabicNumber: "الفصل الأول",
      title: {
        ar: "أرض اللبان والضباب الأسطوري",
        en: "Origins & The Frankincense Trail"
      },
      subtitle: {
        ar: "ظفار وصلالة — مهد العطور الأزلية ونسائم الخريف الاستوائي",
        en: "Dhofar & Salalah — Eternal aromatics and misty monsoon wonders"
      },
      description: {
        ar: "في أقصى الجنوب العُماني، تحتضن أرض اللبان سراً يعود لآلاف السنين. هنا التقت قوافل التجارة القديمة بموانئ سمهرم والبليد لتنقل البخور المقدس إلى فراعنة مصر وأباطرة روما. وفي موسم الخريف، تتحول الجبال والصحاري إلى بساط أخضر سحري يلفّه الرذاذ البارد والشلالات المتدفقة في وادي دربات.",
        en: "In the southern reaches of Oman lies the cradle of the ancient frankincense trade. Here, ancient ports of Sumhuram and Al-Baleed dispatched sacred aromatics to Egyptian pharaohs and Roman emperors. During Khareef, the misty monsoon carpets emerald slopes, creating surreal waterfalls at Wadi Darbat and coastal springs."
      },
      badge: {
        ar: "تراث إنساني عالمي (اليونسكو)",
        en: "UNESCO World Heritage Trail"
      },
      accentColor: "#D4AF37", // Warm Frankincense Gold
      theme: "frankincense",
      category: "nature",
      categoryLabel: { ar: "طبيعة وشلالات", en: "Nature & Falls" },
      weather: { ar: "٢٤°م • رذاذ منعش", en: "24°C • Misty Monsoon" },
      altitude: { ar: "٨٥٠ م عن البحر", en: "850m Altitude" },
      soundscape: "khareef",
      soundscapeName: { ar: "رذاذ خريف ظفار وشلالات دربات", en: "Khareef Mist & Cascades" },
      metrics: [
        { label: { ar: "شجرة لبان مسجلة", en: "Protected Trees" }, value: "100,000+" },
        { label: { ar: "تاريخ تجارة البخور", en: "Trade History" }, value: "5000 ق.م" },
        { label: { ar: "مواقع يونسكو", en: "UNESCO Sites" }, value: "4 مواقع" },
        { label: { ar: "معدل درجات حرارة الخريف", en: "Khareef Avg Temp" }, value: "24°C" }
      ],
      heroImage: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Wadi_Darbat_salalah_1.jpg/960px-Wadi_Darbat_salalah_1.jpg", // Lush misty landscape
      gallery: [
        {
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Wadi_Darbat_salalah_1.jpg/960px-Wadi_Darbat_salalah_1.jpg",
          title: { ar: "شلالات وادي دربات الخضراء", en: "Wadi Darbat Cascades" },
          desc: { ar: "بحيرات زمردية وشلالات مهيبة تتفجر في موسم الخريف بين أشجار التين البري.", en: "Emerald pools and cascading falls flanked by wild fig trees during the monsoon." }
        },
        {
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Oman%2C_Salalah%2C_Blowholes_on_Mughsail_Beach.jpg/960px-Oman%2C_Salalah%2C_Blowholes_on_Mughsail_Beach.jpg",
          title: { ar: "شاطئ المغسيل والنافورات الطبيعية", en: "Mughsail Blowholes" },
          desc: { ar: "اندفاع رذاذ أمواج بحر العرب بقوة هائلة عبر تجاويف الصخور الجيرية الشاهقة.", en: "Ocean blowholes where the Arabian Sea surges up to 30 meters through limestone caverns." }
        },
        {
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Oman%2C_Wadi_Dawkah%2C_Land_of_Frankincense.jpg/960px-Oman%2C_Wadi_Dawkah%2C_Land_of_Frankincense.jpg",
          title: { ar: "أشجار اللبان في وادي دوكة", en: "Wadi Dawkah Frankincense Park" },
          desc: { ar: "موطن شجرة اللبان الحوجري الأجود عالمياً في وادٍ صحراوي طبيعي مدرج باليونسكو.", en: "The protected valley harboring thousands of Boswellia sacra trees yielding imperial-grade resin." }
        }
      ],
      landmarks: [
        {
          name: { ar: "منتزه البليد الأثري ومتحف اللبان", en: "Al-Baleed Archaeological Park" },
          type: { ar: "تراث وآثار", en: "Heritage & Museum" },
          desc: { ar: "الميناء التجاري التاريخي لعاصمة ظفار الإسلامية الذي زاره ماركو بولو وابن بطوطة.", en: "Ancient port and maritime museum showcasing maritime trade and Omani navigation mastery." }
        },
        {
          name: { ar: "كهف طيق وشلالات أتين", en: "Tawi Atair Sinkhole & Cave" },
          type: { ar: "ظاهرة جيولوجية نادرة", en: "Geological Wonder" },
          desc: { ar: "واحدة من أضخم حفر الإذابة الجيولوجية في العالم وملاذ الطيور النادرة.", en: "One of the world's deepest sinkholes, dropping 211 meters into ancient subterranean chambers." }
        },
        {
          name: { ar: "سوق الحافة التراثي", en: "Al-Haffa Traditional Souq" },
          type: { ar: "تجربة تسوق عطرية", en: "Aromatic Market" },
          desc: { ar: "أشهر أسواق بيع اللبان الحوجري والمباخر الظفارية الفخارية والمخلطات العطرية.", en: "The iconic seaside bazaar where frankincense, myrrh, and hand-carved clay burners abound." }
        }
      ],
      experiences: [
        {
          title: { ar: "استنشاق عبير اللبان النقي", en: "The Sacred Resin Ritual" },
          desc: { ar: "جولة حصرية لمعاينة طريقة جني حبات اللبان البيضاء الفاخرة من جذوع الأشجار العتيقة.", en: "Private masterclass on harvesting translucent white Boswellia gum directly from protected groves." }
        },
        {
          title: { ar: "مغامرة قوارب وادي دربات", en: "Kayaking the Emerald Lake" },
          desc: { ar: "التجديف بين الجبال المكسوة بالضباب وتحت ظلال أشجار السدر المعمرة.", en: "Drift in serene waters surrounded by misty cloud forest and mountain wildlife." }
        }
      ],
      bestSeason: {
        ar: "يونيو إلى سبتمبر (موسم الخريف الاستوائي) وللشمس المعتدلة من أكتوبر إلى مارس",
        en: "June to September for the Khareef mist; October to March for pleasant sunny beach weather"
      }
    },

    {
      id: "chapter-2",
      number: "02",
      roman: "Chapter II",
      arabicNumber: "الفصل الثاني",
      title: {
        ar: "حصون المجد والعاصمة مسقط",
        en: "Fortresses & The Soul of Muscat"
      },
      subtitle: {
        ar: "من نزوى عاصمة العلم إلى كورنيش مطرح وقصر العلم الشامخ",
        en: "From the scholars' fortress of Nizwa to Muscat’s grand harbors"
      },
      description: {
        ar: "شواهد العمارة العمانية الدفاعية تحكي صمود أمة سادت أعالي البحار وقاومت الغزاة عبر القرون. من قلعة نزوى ببرجها الدائري الأضخم في شبه الجزيرة، إلى حصن بهلاء المسوّر بـ ١٢ كيلومتراً من الطين والمدرج عالمياً، وصولاً إلى مسقط العاصمة الهادئة حيث تلتقي دار الأوبرا السلطانية بأسواق الفضة واللبان في مطرح العريقة.",
        en: "Oman’s military architecture echoes a maritime empire that stood unconquered across centuries. From Nizwa Fort’s titanic circular drum tower and Bahla Fort’s UNESCO-listed 12km adobe fortifications, to Muscat’s timeless tranquility where the Royal Opera House meets the winding silver alleys of Mutrah Souq."
      },
      badge: {
        ar: "عمارة وقلاع تاريخية",
        en: "Architectural & Citadel Marvels"
      },
      accentColor: "#B85D19", // Terracotta Adobe & Fort Stone
      theme: "fortress",
      category: "heritage",
      categoryLabel: { ar: "تاريخ وقلاع", en: "Heritage & Forts" },
      weather: { ar: "٢٦°م • مشمس ومعتدل", en: "26°C • Mild & Sunny" },
      altitude: { ar: "٤٩٠ م عن البحر", en: "490m Altitude" },
      soundscape: "fortress",
      soundscapeName: { ar: "أصداء القلاع وبخور مطرح", en: "Citadel Echoes & Frankincense" },
      metrics: [
        { label: { ar: "قلعة وحصن تاريخي", en: "Preserved Forts" }, value: "500+ قلعة" },
        { label: { ar: "عمر حصن بهلاء", en: "Bahla Fort Age" }, value: "3000 عام" },
        { label: { ar: "ارتفاع برج قلعة نزوى", en: "Nizwa Tower Height" }, value: "30 متراً" },
        { label: { ar: "سعة جامع السلطان قابوس", en: "Grand Mosque Capacity" }, value: "20,000 مصلٍ" }
      ],
      heroImage: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Sultan_Qaboos_Grand_Mosque_%281%29.jpg/960px-Sultan_Qaboos_Grand_Mosque_%281%29.jpg", // Sultan Qaboos Grand Mosque / Forts
      gallery: [
        {
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Sultan_Qaboos_Grand_Mosque_%281%29.jpg/960px-Sultan_Qaboos_Grand_Mosque_%281%29.jpg",
          title: { ar: "جامع السلطان قابوس الأكبر", en: "Sultan Qaboos Grand Mosque" },
          desc: { ar: "تحفة العمارة الإسلامية الحديثة بالرخام الإيطالي وأضخم ثريا كريستال وسجادة منسوجة يدوياً.", en: "Masterpiece of Islamic design with hand-loomed Persian carpet and 14m Swarovski chandelier." }
        },
        {
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Nizwa_Fort_Detail.JPG/960px-Nizwa_Fort_Detail.JPG",
          title: { ar: "قلعة نزوى وسوقها العتيق", en: "Nizwa Fort & Heritage Market" },
          desc: { ar: "البرج الدائري المنيع وشهد منافسة سوق الأغنام الجمعية وأرقى صاغة الخناجر الفضية.", en: "Titanic circular bastion overlooking date palm oases and the legendary Friday livestock auction." }
        },
        {
          url: "https://upload.wikimedia.org/wikipedia/commons/5/54/Mutrah_Corniche%2C_Muscat.JPG",
          title: { ar: "كورنيش مطرح وميناء السلطان قابوس", en: "Mutrah Corniche & Port" },
          desc: { ar: "ممشى ساحلي ساحر تلتقي فيه السفن الشراعية التقليدية مع بيوت الواجهة البحرية التاريخية.", en: "Crescent-shaped waterfront embraced by craggy peaks, traditional dhows, and Arabian minarets." }
        }
      ],
      landmarks: [
        {
          name: { ar: "حصن بهلاء وواحة الفخار", en: "Bahla Fort (UNESCO)" },
          type: { ar: "موقع تراث عالمي", en: "UNESCO World Heritage" },
          desc: { ar: "حصن ضخم من الطين المحروق يعود لحضارات ما قبل الإسلام مع تقاليد صناعة الخزف الشهيرة.", en: "Immense mudbrick fortress dating to the 12th century Banu Nabhan dynasty with ancient ceramic kilns." }
        },
        {
          name: { ar: "دار الأوبرا السلطانية مسقط", en: "Royal Opera House Muscat" },
          type: { ar: "فنون وثقافة معمارية", en: "Performing Arts & Culture" },
          desc: { ar: "أول دار أوبرا في الخليج العربي، تجمع الفخامة العمانية بأحدث تقنيات الصوت العالمية.", en: "Pinnacle of cultural sophistication blending Omani marble artistry with acoustics par excellence." }
        },
        {
          name: { ar: "قلعتي الجلالي والميراني", en: "Al-Jalali & Al-Mirani Forts" },
          type: { ar: "حراسة بحرية تاريخية", en: "Harbor Guardians" },
          desc: { ar: "قلعتان شيدتا على صخور تحرس قصر العلم وميناء مسقط التاريخي منذ القرن السادس عشر.", en: "Twin fortresses perched atop sea cliffs guarding Muscat Bay and Al-Alam Palace." }
        }
      ],
      experiences: [
        {
          title: { ar: "حضور مزاد سوق نزوى فجر الجمعة", en: "The Friday Nizwa Livestock Auction" },
          desc: { ar: "تجربة شعبية أصيلة لمشاهدة المزايدة على الخيول والماشية وتبادل التحايا القبلية التراثية.", en: "Vibrant living tradition where breeders gather at dawn to circle livestock amidst spirited bidding." }
        },
        {
          title: { ar: "جولة سوق مطرح للفضيات والبخور", en: "Treasure Hunting in Mutrah Souq" },
          desc: { ar: "التجول في الأزقة المسقوفة بخشب الصندل لاقتناء الخناجر العمانية والفضة الخالصة.", en: "Wander through cedar-roofed labyrinthine alleys filled with vintage silver, antique khanjars, and musk." }
        }
      ],
      bestSeason: {
        ar: "أكتوبر إلى أبريل (أجواء شتوية مثالية للتجول وزيارة القلاع والأسواق)",
        en: "October to April with crisp breezes and sunny days ideal for walking historic quarters"
      }
    },

    {
      id: "chapter-3",
      number: "03",
      roman: "Chapter III",
      arabicNumber: "الفصل الثالث",
      title: {
        ar: "قمم الجبال الشاهقة والأودية الزمردية",
        en: "Majestic Peaks & Emerald Canyons"
      },
      subtitle: {
        ar: "جبل شمس والجبل الأخضر — مغامرات الأودية الكلسية وبرك المياه العذبة",
        en: "Jebel Shams & Jebel Akhdar — Vertiginous canyons and turquoise oasis waters"
      },
      description: {
        ar: "تتسامى سلسلة جبال الحجر لتلامس السحاب عند قمة جبل شمس بارتفاع يتجاوز ٣,٠٠٠ متر مشكّلة 'جراند كانيون العرب' بأعماق سحيقة تخطف الأنفاس. وعلى مقربة منها، ترتفع مدرجات الجبل الأخضر المكسوة بأشجار الرمان وبساتين الورد الجبلي. وفي قيعان هذه الجبال، تختبئ أودية ساحرة كوادي شاب ووادي بني خالد بمياهها الزمردية الرقراقة التي تدعوك للسباحة بين الصخور الملساء.",
        en: "The Al Hajar mountain range pierces the sky at Jebel Shams, reaching 3,009 meters to carve Arabia’s Grand Canyon. Nearby, Jebel Akhdar’s high-altitude terraces bloom with pomegranates, walnuts, and damask roses used to distill legendary Omani rosewater. Deep inside mountain folds, hidden paradises like Wadi Shab and Wadi Bani Khalid invite adventurers to swim through crystal caves and turquoise river beds."
      },
      badge: {
        ar: "مغامرات الطبيعة والقمم",
        en: "Alpine & Canyon Expeditions"
      },
      accentColor: "#1B5E20", // Deep Emerald Wadi Green
      theme: "mountains",
      category: "mountain",
      categoryLabel: { ar: "قمم وأودية", en: "Peaks & Canyons" },
      weather: { ar: "١٦°م • نسيم القمم البارد", en: "16°C • Crisp Alpine Breeze" },
      altitude: { ar: "٣,٠٠٩ م (أعلى قمة)", en: "3,009m Highest Peak" },
      soundscape: "mountains",
      soundscapeName: { ar: "رياح قمم شمس وخرير الأودية", en: "Summit Winds & Wadi Streams" },
      metrics: [
        { label: { ar: "ارتفاع جبل شمس", en: "Jebel Shams Peak" }, value: "3,009 م" },
        { label: { ar: "عمق الشرفة الكبرى", en: "Grand Canyon Depth" }, value: "1,000+ م" },
        { label: { ar: "مدرجات الرمان والورد", en: "Rosewater Terraces" }, value: "2,000 م فوق البحر" },
        { label: { ar: "طول مسار وادي شاب", en: "Wadi Shab Hike" }, value: "3.5 كم" }
      ],
      heroImage: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Jebel_Shams_Canyon_2.jpg/960px-Jebel_Shams_Canyon_2.jpg", // Mountain canyon
      gallery: [
        {
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Jebel_Shams_Canyon_2.jpg/960px-Jebel_Shams_Canyon_2.jpg",
          title: { ar: "شرفة جبل شمس الكبرى", en: "The Balcony Walk of Jebel Shams" },
          desc: { ar: "مسار المشي الجبلي الأسطوري المعلق على حافة شفة الكانيون المطلة على قرية ساب بني خميس.", en: "The iconic rim hike etched into sheer limestone precipices leading to the deserted hamlet of As Sab." }
        },
        {
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Wadi_Shab_1.jpg/960px-Wadi_Shab_1.jpg",
          title: { ar: "وادي شاب والكهف السري", en: "Wadi Shab Hidden Water Cave" },
          desc: { ar: "مضيق مائي خلاب يتطلب السباحة عبر صدع صخري ضيق للوصول إلى شلال داخلي باهر.", en: "Trek through palm orchards and swim into a subterranean cave with a waterfall cascading from above." }
        },
        {
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Jebel_Akhdar_view.jpg/960px-Jebel_Akhdar_view.jpg",
          title: { ar: "مدرجات الجبل الأخضر المعلقة", en: "Terraced Orchards of Jebel Akhdar" },
          desc: { ar: "قرى حجرية تاريخية تتدلى فوق مزارع الورد التي تقطف في شهر إبريل لاستخلاص ماء الورد العماني.", en: "Centuries-old stone hamlets hanging on clifftops overlooking terraced pomegranate and rose farms." }
        }
      ],
      landmarks: [
        {
          name: { ar: "وادي بني خالد", en: "Wadi Bani Khalid" },
          type: { ar: "واحة دائمة الجريان", en: "Year-Round Oasis" },
          desc: { ar: "برك مائية فيروزية هادئة تحيط بها أشجار النخيل الباسقة وتجاويف كهف مقل الاستكشافي.", en: "Vibrant desert haven featuring huge natural pools of turquoise spring water and hidden caves." }
        },
        {
          name: { ar: "هوتة كهف — قطار الأعماق", en: "Al Hoota Cave" },
          type: { ar: "كهف جيولوجي وكائنات نادرة", en: "Subterranean Wonder" },
          desc: { ar: "كهف طبيعي يمتد لـ ٥ كيلومترات يحتوي على بحيرة تحت أرضية تسكنها أسماك عمياء نادرة.", en: "Over 2 million years old, featuring subterranean stalactites, stalagmites, and blind cavefish." }
        },
        {
          name: { ar: "مسار وادي طيوي", en: "Wadi Tiwi 9-Village Trail" },
          type: { ar: "طبيعة ومغامرة جبلية", en: "Dramatic Gorge Trek" },
          desc: { ar: "أحد أعمق الأودية الجبلية وأكثرها خضرة، يربط تسع قرى تقليدية بنظام أفلاج تاريخي.", en: "Lush deep gorge hugging nine isolated farming villages fed by ancient mountain falaj channels." }
        }
      ],
      experiences: [
        {
          title: { ar: "النزول بالحبال في مضيق الثعابين", en: "Snake Gorge Canyoneering" },
          desc: { ar: "المغامرة الأكثر إثارة لعشاق القفز والسباحة والانزلاق بين الجدران الصخرية الشاهقة في وادي بني عوف.", en: "High-adrenaline canyoning expedition featuring cliff jumps, natural slides, and technical rappels." }
        },
        {
          title: { ar: "موسم تقطير ماء الورد بالجبل الأخضر", en: "Rose Harvest & Distillation" },
          desc: { ar: "معايشة طقوس المزارعين في إشعال الأفران الطينية التراثية لاستخلاص أزكى ماء ورد عماني.", en: "Witness local artisans using smoky clay mud ovens to distill fragrant pink petals into pure rose elixir." }
        }
      ],
      bestSeason: {
        ar: "طوال العام! في الصيف يتميز الجبل الأخضر بطقس معتدل (22°C)، وفي الشتاء تتساقط أحياناً الثلوج الخفيفة على قمة جبل شمس",
        en: "Year-round: Refreshingly cool summers (22°C) on high plateaus, crisp winter mornings on Jebel Shams"
      }
    },

    {
      id: "chapter-4",
      number: "04",
      roman: "Chapter IV",
      arabicNumber: "الفصل الرابع",
      title: {
        ar: "رمال الشرقية وسكون السماء الفلكية",
        en: "Golden Dunes & Cosmic Silence"
      },
      subtitle: {
        ar: "رمال وهيبة وبدية — أمواج الذهب، خيام البدو، وليالي النجوم الصافية",
        en: "Wahiba Sands & Bidiya — Rolling amber seas, Bedouin hospitality, and starry infinity"
      },
      description: {
        ar: "على امتداد ١٢,٥٠٠ كيلومتر مربع، تتماوج رمال وهيبة في بحر لامتناهٍ من الكثبان الطولية التي يصل ارتفاعها إلى ١٠٠ متر بألوان تتدرج من النحاسي الدافئ إلى الذهبي الساطع. هنا يعيش الزائر تجربة انعدام الضجيج وسكون الليل التام، حيث تبدو مجرة درب التبانة كأنها تتدلى قريبة من راحة يدك بجانب نار السمر ودلة القهوة العمانية.",
        en: "Stretching across 12,500 square kilometers, the Wahiba Sands roll like frozen ocean waves of amber and copper, with dunes rising over 100 meters. Here, silence becomes a presence. As daylight dissolves into twilight, the Milky Way ignites across ink-black skies, accompanied only by the aroma of Omani cardamon coffee and campfire embers."
      },
      badge: {
        ar: "سحر الصحراء والفلك",
        en: "Desert Wilderness & Astronomy"
      },
      accentColor: "#E09F3E", // Golden Amber Sand
      theme: "desert",
      category: "desert",
      categoryLabel: { ar: "صحراء وفلك", en: "Desert & Stars" },
      weather: { ar: "٢١°م • ليل نقي منعش", en: "21°C • Starlit Crisp Night" },
      altitude: { ar: "١٥٠ م عن البحر", en: "150m Altitude" },
      soundscape: "desert",
      soundscapeName: { ar: "سكون الكثبان ولهيب نار السمر", en: "Dune Silence & Campfire Embers" },
      metrics: [
        { label: { ar: "مساحة صحراء الرمال", en: "Dune Coverage" }, value: "12,500 كم²" },
        { label: { ar: "ارتفاع الكثبان الرملية", en: "Max Dune Height" }, value: "100+ م" },
        { label: { ar: "أنواع الكائنات المتأقلمة", en: "Desert Flora/Fauna" }, value: "200+ نوع" },
        { label: { ar: "وضوح السماء الفلكية", en: "Dark Sky Bortle Scale" }, value: "Class 1 (أعلى نقاء)" }
      ],
      heroImage: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Camels_in_Wahiba_Sands_03.jpg/960px-Camels_in_Wahiba_Sands_03.jpg", // Desert dunes at sunset
      gallery: [
        {
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Sunset_in_the_desert_Wahiba_Sands_Bidiya%2C_Oman_%2853697946978%29.jpg/960px-Sunset_in_the_desert_Wahiba_Sands_Bidiya%2C_Oman_%2853697946978%29.jpg",
          title: { ar: "غروب الشمس فوق كثبان بدية", en: "Sunset Over Bidiya Dunes" },
          desc: { ar: "تحول لون الرمال من الأصفر اللامع إلى الأحمر القرمزي في مشهد بصري استثنائي.", en: "The dynamic shifting colors of the dunes as sunset bathes the ridges in fiery crimson." }
        },
        {
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Wahiba_Sands%2C_Oman_%28Unsplash%29.jpg/960px-Wahiba_Sands%2C_Oman_%28Unsplash%29.jpg",
          title: { ar: "ليالي الرصد الفلكي والنجوم", en: "Stargazing under Pristine Skies" },
          desc: { ar: "سماء خالية تماماً من التلوث الضوئي تكشف سدم المجرة وأقواس النجوم بوضوح تام.", en: "Zero light pollution provides an awe-inspiring telescope view of the galactic core." }
        },
        {
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Sunset_over_Desert_Camp_Resort_in_Wahiba_Sands_Bidiya%2C_Oman_%2853697946988%29.jpg/960px-Sunset_over_Desert_Camp_Resort_in_Wahiba_Sands_Bidiya%2C_Oman_%2853697946988%29.jpg",
          title: { ar: "المخيمات البدوية الفاخرة", en: "Luxury Bedouin Glamping" },
          desc: { ar: "إقامة تجمع بين الراحة الملكية المعاصرة وتجربة حياة البادية الأصيلة تحت قباب الشعر.", en: "Boutique desert pavilions combining five-star luxury with authentic Bedouin storytelling." }
        }
      ],
      landmarks: [
        {
          name: { ar: "كثبان رمال آل وهيبة الشرقية", en: "Sharqiya Sands Wilderness" },
          type: { ar: "بيئة طبيعية محمية", en: "Pristine Desert Ecosystem" },
          desc: { ar: "نظام بيئي صحراوي فريد يربط الواحات الداخلية بسواحل بحر العرب عند شاطئ خلوف الأبيض.", en: "Extensive sand sea that descends all the way to sugar-white dunes at Khaluf Beach." }
        },
        {
          name: { ar: "مخيمات بدية السياحية", en: "Bidiya Desert Gateway" },
          type: { ar: "واحة الانطلاق والمغامرة", en: "Adventure Hub" },
          desc: { ar: "نقطة انطلاق سباقات وتحديات الدفع الرباعي وركوب الهجن والتزلج على الرمال.", en: "The staging ground for dune bashing, quad expeditions, camel treks, and sandboarding." }
        },
        {
          name: { ar: "رمال الربع الخالي (أم السميم)", en: "The Empty Quarter Edge" },
          type: { ar: "أكبر صحراء رملية متصلة", en: "Rub' al Khali Gateway" },
          desc: { ar: "تحدي المغامرة الأقصى حيث الهدوء المطلق والرمال التي عبرها الرحالة مبارك بن لندن (ويلفريد ثيسيجر).", en: "The ultimate frontier traversed by legendary explorer Wilfred Thesiger." }
        }
      ],
      experiences: [
        {
          title: { ar: "التزلج على الرمال وركوب الجمال عند الشروق", en: "Sunrise Camel Caravan & Sandboarding" },
          desc: { ar: "الاستيقاظ على برودة نسيم الفجر وركوب الإبل لمشاهدة أول خيوط الشمس تلامس قمم الكثبان.", en: "Silent dawn caravan atop Arabian camels as first light ignites golden ridge lines." }
        },
        {
          title: { ar: "عشاء الشواء البدوي المدفون (المظبي والشواء)", en: "Traditional Under-Sand Shuwa Feast" },
          desc: { ar: "تذوق اللحم المتبل بالأعشاب والملفوف بسعف النخيل والمطبوخ في تنور رملي مدفون لمدة يوم كامل.", en: "Succulent Omani meat spiced with wild herbs and slow-roasted for 24 hours in subterranean sand pits." }
        }
      ],
      bestSeason: {
        ar: "أكتوبر إلى مارس (أيام مشمسة دافئة وليالٍ باردة منعشة مثالية لإشعال النيران والتخييم)",
        en: "October to March with pleasant daytime temperatures and invigorating cool desert nights"
      }
    },

    {
      id: "chapter-5",
      number: "05",
      roman: "Chapter V",
      arabicNumber: "الفصل الخامس",
      title: {
        ar: "مضايق مسندم والشواطئ الفيروزية",
        en: "Fjords of Musandam & Azure Waters"
      },
      subtitle: {
        ar: "من نرويج الشرق الأوسط في خصب إلى محمية السلاحف الخضراء برأس الجنز",
        en: "From Musandam’s fjord labyrinth to the green sea turtle shores of Ras Al Jinz"
      },
      description: {
        ar: "حيث تعانق جبال الحجر مياه مضيق هرمز وبحر عمان، تتشكل مضايق مسندم الأسطورية الملقبة بـ 'نرويج الشرق'. ممرات بحرية عميقة تبحر فيها سفن 'الداو' الخشبية التراثية، محاطة بأسراب الدلافين المرحة التي تسبح بجوار القوارب. وعلى امتداد الساحل الشرقي نحو صور والدقم، تحتضن شواطئ رأس الجنز أحد أندر ملاذات تعشيش السلاحف البحرية الخضراء على وجه الأرض.",
        en: "Where the craggy Hajar mountains plunge vertically into the azure Strait of Hormuz, the majestic fjords of Musandam emerge—known worldwide as the 'Norway of Arabia'. Traditional wooden dhows glide through glassy khors accompanied by acrobatic pods of wild dolphins. Further southeast, the dramatic coasts of Sur and Ras Al Jinz provide a sacred sanctuary for green turtles nesting under moonlight."
      },
      badge: {
        ar: "مضايق وبحار أسطورية",
        en: "Marine & Coastal Sanctuaries"
      },
      accentColor: "#007791", // Deep Marine Cyan
      theme: "coast",
      category: "sea",
      categoryLabel: { ar: "بحار ومضايق", en: "Fjords & Marine" },
      weather: { ar: "٢٥°م • نسيم البحر اللطيف", en: "25°C • Gentle Coastal Swell" },
      altitude: { ar: "مستوى سطح البحر", en: "Sea Level" },
      soundscape: "coast",
      soundscapeName: { ar: "أمواج خور شم وأسراب الدلافين", en: "Khor Sham Fjords & Ocean Swell" },
      metrics: [
        { label: { ar: "طول السواحل العمانية", en: "Omani Coastline" }, value: "3,165 كم" },
        { label: { ar: "سلاحف تعشش سنوياً في رأس الجنز", en: "Nesting Green Turtles" }, value: "20,000+" },
        { label: { ar: "عمق مضائق مسندم البحرية", en: "Fjord Sea Depths" }, value: "100+ م" },
        { label: { ar: "أنواع الشعب المرجانية النادرة", en: "Coral Species" }, value: "130+ نوع" }
      ],
      heroImage: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Dhow_trip_in_the_fjords_of_Musandam%2C_Oman_%2836208102524%29.jpg/960px-Dhow_trip_in_the_fjords_of_Musandam%2C_Oman_%2836208102524%29.jpg", // Fjord / Ocean shore
      gallery: [
        {
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Dhow_trip_in_the_fjords_of_Musandam%2C_Oman_%2836208102524%29.jpg/960px-Dhow_trip_in_the_fjords_of_Musandam%2C_Oman_%2836208102524%29.jpg",
          title: { ar: "مضيق خور شم وسفن الداو", en: "Khor Sham Fjords by Wooden Dhow" },
          desc: { ar: "مضيق بحري بطول ١٦ كم تحيط به جبال عمودية رمادية ويعج بالدلافين الحدباء والقرى البحرية المعزولة.", en: "A 16km turquoise fjord sheltered by towering limestone peaks, home to wild pods of coastal dolphins." }
        },
        {
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Green_trurtle_at_ras_al_jinz_oman.JPG/960px-Green_trurtle_at_ras_al_jinz_oman.JPG",
          title: { ar: "محمية السلاحف في رأس الجنز", en: "Ras Al Jinz Turtle Sanctuary" },
          desc: { ar: "مشاهدة السلاحف الخضراء العملاقة وهي تضع بيوضها ليلاً وتعود ببطء إلى أحضان المحيط الهندي.", en: "Guided nighttime beach walks witnessing endangered green turtles laying clutches on pristine sands." }
        },
        {
          url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Dimaniyat_Islands_1.jpg/960px-Dimaniyat_Islands_1.jpg",
          title: { ar: "جزر الديمانيات الطبيعية", en: "Daymaniyat Islands Coral Reserve" },
          desc: { ar: "جنة الغوص السطحي والغطس بالمياه النقية حيث تسبح أسماك القرش الحوتي وأسماك الشعاب الملونة.", en: "UNESCO-protected marine archipelago famed for pristine coral gardens and gentle whale sharks." }
        }
      ],
      landmarks: [
        {
          name: { ar: "قلعة خصب التاريخية", en: "Khasab Castle & Harbor" },
          type: { ar: "تراث بحري استراتيجي", en: "Strategic Maritime Fort" },
          desc: { ar: "قلعة ساحلية برتغالية الأصل بنيت في القرن السابع عشر تحرس مدخل مضيق هرمز الحيوي.", en: "17th-century coastal fortress restored to house exhibits on Musandam’s unique boatbuilding customs." }
        },
        {
          name: { ar: "مدينة صور ومصنع السفن التقليدية", en: "Sur Historic Dhow Shipyards" },
          type: { ar: "صناعة الملاحة التاريخية", en: "Artisan Dhow Craftsmanship" },
          desc: { ar: "المدينة البحرية الوحيدة التي ما زالت تبني سفن الغنجة والسنبوق التراثية يدوياً بدون مسامير حديدية.", en: "The living boatyards where skilled Omani shipwrights shape majestic hardwood vessels entirely by hand." }
        },
        {
          name: { ar: "شاطئ رأس الحد وشبه جزيرة مسندم", en: "Ras Al Hadd & Telegraph Island" },
          type: { ar: "نقطة شروق الشمس الأولى", en: "Arabia’s First Sunrise Spot" },
          desc: { ar: "أول نقطة تشرق عليها الشمس في شبه الجزيرة العربية وموقع جزيرة التلغراف الفيكتورية القديمة.", en: "The easternmost shore where Arabia greets dawn, plus historic telegraph relay outpost ruins." }
        }
      ],
      experiences: [
        {
          title: { ar: "رحلة الداو البحرية ومرافقة الدلافين", en: "Dhow Cruise with Wild Dolphins" },
          desc: { ar: "الإبحار مع تقديم القهوة العمانية والفاكهة الطازجة والسباحة في مياه جزيرة التلغراف الهادئة.", en: "Relax on Persian carpets aboard a vintage dhow as wild dolphins leap within arm's reach of the bow." }
        },
        {
          title: { ar: "الغوص مع السلاحف والشعاب المرجانية", en: "Snorkeling Daymaniyat Reefs" },
          desc: { ar: "الاستمتاع بمياه نقية برؤية تصل لـ ٣٠ متراً لمشاهدة الكائنات البحرية المحمية.", en: "Float among colorful soft corals, eagle rays, and friendly sea turtles in crystal lagoons." }
        }
      ],
      bestSeason: {
        ar: "أكتوبر إلى مايو لمسندم ومحيط صور، وأشهر الصيف مثالية للغطس البحري في جزر الديمانيات",
        en: "October to May for Musandam dhow cruises; summer months offer peak water clarity for snorkeling"
      }
    }
  ],

  epilogue: {
    title: {
      ar: "خاتمة الدورة: روح الضيافة ونكهة الأصالة",
      en: "Cycle Complete: The Soul of Omani Hospitality"
    },
    subtitle: {
      ar: "فنجان قهوة تفوح بالزعفران والهيل، وحلوى عُمانية طازجة ترحب بك كأحد أفراد الدار",
      en: "A piping cup of saffron coffee, warm halwa, and an embrace that welcomes you as family"
    },
    description: {
      ar: "لا تكتمل دورة السفر في عُمان دون الوقوف عند جوهرها الأعمق: الإنسان العُماني. في كل قرية، فوق قمم الجبال، وبين خيام الصحراء، تفتح الأبواب بابتسامة حقيقية وترحيب 'حيّاك الله'. تتناغم رشفات القهوة العُمانية المعدّة بالهيل وماء ورد الجبل الأخضر مع لقيمات الحلوى العُمانية في طقس كرم أصيل يمتد عبر الأجيال.",
      en: "No journey through Oman is truly complete without experiencing its ultimate treasure: its people. Across secluded mountain hamlets and desert encampments, doors open with genuine smiles and the cherished greeting 'Hayyakum Allah'. Every sip of saffron and cardamom kahwa, paired with slow-stirred Omani halwa, seals an indelible bond of true Arabian hospitality."
    },
    metrics: [
      { label: { ar: "مؤشر الأمان والسلام العالمي", en: "Global Peace & Safety" }, value: "بين الأفضل عالمياً" },
      { label: { ar: "تقاليد الضيافة المتوارثة", en: "Hospitality Heritage" }, value: "أصالة أزلية" }
    ],
    ctaText: {
      ar: "صمم رحلتك عبر الفصول",
      en: "Plan Your Oman Journey"
    }
  },

  itineraries: [
    {
      id: "itinerary-3d",
      duration: 3,
      name: {
        ar: "عطلة نهاية الأسبوع الساحرة (٣ أيام)",
        en: "The Golden Weekend (3 Days)"
      },
      subtitle: {
        ar: "مسقط العاصمة، حصن نزوى التاريخي، ومغامرة وادي شاب",
        en: "Muscat highlights, Nizwa Fort & Wadi Shab adventure"
      },
      chaptersCovered: ["chapter-2", "chapter-3"],
      days: [
        {
          day: 1,
          title: { ar: "مسقط: جامع السلطان قابوس وسوق مطرح", en: "Muscat: Grand Mosque & Mutrah Souq" },
          details: { ar: "زيارة الصباح لجامع السلطان قابوس، ثم جولة مسائية في كورنيش وسوق مطرح لشراء اللبان والفضة وتناول العشاء البحري.", en: "Morning exploration of the Grand Mosque followed by sunset walk along Mutrah Corniche and souq shopping." }
        },
        {
          day: 2,
          title: { ar: "نزوى: قلعة البرج الدائري ومزارع النخيل", en: "Nizwa: Ancient Fortress & Date Oases" },
          details: { ar: "الانطلاق إلى نزوى لزيارة القلعة التاريخية وحصن بهلاء المدرج باليونسكو وتذوق الحلوى الساخنة في السوق القديم.", en: "Scenic drive to Nizwa Fort, UNESCO Bahla fortress, and tasting freshly made Omani halwa." }
        },
        {
          day: 3,
          title: { ar: "وادي شاب ومغارة الشلال", en: "Wadi Shab: The Hidden Waterfall Canyon" },
          details: { ar: "التوجه للساحل الشرقي للمشي في مضيق وادي شاب والسباحة في الكهف المائي الطبيعي قبل العودة لمسقط.", en: "Hike and swim through turquoise canyon pools into the secret waterfall cavern." }
        }
      ]
    },
    {
      id: "itinerary-7d",
      duration: 7,
      name: {
        ar: "المسار الكلاسيكي المتوازن (٧ أيام)",
        en: "The Classic Odyssey (7 Days)"
      },
      subtitle: {
        ar: "مسقط، جبل شمس، وادي بني خالد، رمال وهيبة، وصور البحرية",
        en: "Muscat, Jebel Shams, Emerald Wadis, Wahiba Sands & Sur"
      },
      chaptersCovered: ["chapter-2", "chapter-3", "chapter-4", "chapter-5"],
      days: [
        {
          day: 1,
          title: { ar: "الوصول إلى مسقط والواجهة البحرية", en: "Arrival in Muscat & Historic Waterfront" },
          details: { ar: "جولة قصر العلم، دار الأوبرا السلطانية، وكورنيش مطرح.", en: "Al Alam Palace, Royal Opera House, and coastal sunset." }
        },
        {
          day: 2,
          title: { ar: "نزوى وبساتين الجبل الأخضر", en: "Nizwa Fort & Jebel Akhdar Terraces" },
          details: { ar: "قلعة نزوى، التوجه لمرتفعات الجبل الأخضر والإقامة في منتجع جبلي بإطلالة الوادي.", en: "Visit historic bastions and ascend to alpine clifftop resorts." }
        },
        {
          day: 3,
          title: { ar: "جبل شمس والكانيون العظيم", en: "Jebel Shams: Grand Canyon Hike" },
          details: { ar: "المشي على مسار الشرفة والاستمتاع بهواء القمم البارد وغروب الشمس فوق السحاب.", en: "Balcony walk overlooking the 1000m abyss with sweeping sunset views." }
        },
        {
          day: 4,
          title: { ar: "واحة وادي بني خالد المائية", en: "Wadi Bani Khalid Emerald Oasis" },
          details: { ar: "النزول من الجبال للسباحة في برك المياه الفيروزية العذبة والاسترخاء بين أشجار النخيل.", en: "Swim in year-round natural springs flanked by towering palms." }
        },
        {
          day: 5,
          title: { ar: "رمال وهيبة ومخيم النجوم الفاخر", en: "Wahiba Sands & Stargazing Camp" },
          details: { ar: "مغامرة القيادة على الكثبان الذهبية، ركوب الإبل، وعشاء الشواء البدوي تحت قبة المجرة.", en: "Dune bashing, sunset camel ride, and Bedouin feast around embers." }
        },
        {
          day: 6,
          title: { ar: "مدينة صور وسلاحف رأس الجنز", en: "Maritime Sur & Turtle Night Walk" },
          details: { ar: "زيارة مصنع صناعة سفن الداو بصور، ثم جولة ليلية بمحمية رأس الجنز لمشاهدة السلاحف الخضراء.", en: "Traditional dhow shipyards in Sur and moonlight turtle nesting tour." }
        },
        {
          day: 7,
          title: { ar: "وادي شاب وهضبة بمة والعودة", en: "Wadi Shab & Bimmah Sinkhole" },
          details: { ar: "التوقف عند هوية نجم (Bimmah Sinkhole) والسباحة في مياهها الكريستالية قبل مغادرة السلطنة.", en: "Swim at the emerald Bimmah sinkhole before heading to Muscat airport." }
        }
      ]
    },
    {
      id: "itinerary-10d",
      duration: 10,
      name: {
        ar: "الدورة العمانية الشاملة (١٠ أيام)",
        en: "The Grand Oman Cycle (10 Days)"
      },
      subtitle: {
        ar: "من ضباب صلالة وأرض اللبان إلى قمم الحجر ومضايق مسندم",
        en: "From Salalah's frankincense mist to mountain heights & Musandam fjords"
      },
      chaptersCovered: ["chapter-1", "chapter-2", "chapter-3", "chapter-4", "chapter-5"],
      days: [
        {
          day: 1,
          title: { ar: "صلالة: شلالات دربات وبساتين الموز والفافاي", en: "Salalah: Wadi Darbat & Tropical Groves" },
          details: { ar: "استكشاف شلالات وادي دربات، قوارب البحيرة، وسوق الفواكه الاستوائية بصلالة.", en: "Lush waterfalls, emerald boating, and fresh coconut stalls in Salalah." }
        },
        {
          day: 2,
          title: { ar: "مسار اللبان والنافورات البحرية بالمغسيل", en: "Frankincense Route & Mughsail Blowholes" },
          details: { ar: "زيارة منتزه وادي دوكة للبان، شاطئ المغسيل وكهف المرنيف، وميناء سمهرم التاريخي.", en: "UNESCO frankincense groves, oceanic blowholes, and Sumhuram ruins." }
        },
        {
          day: 3,
          title: { ar: "الطيران إلى مسقط وكورنيش مطرح", en: "Flight to Muscat & Heritage Harbor" },
          details: { ar: "رحلة طيران داخلية مريحة إلى مسقط، جولة مسائية في سوق مطرح والمطاعم البحرية.", en: "Short domestic flight to Muscat and sunset seaside promenade." }
        },
        {
          day: 4,
          title: { ar: "العمارة العمانية: جامع السلطان والأوبرا", en: "Sultan Qaboos Mosque & Royal Opera" },
          details: { ar: "جولة ثقافية في أبرز معالم العاصمة الحديثة وتناول القهوة في ممشى الموج.", en: "Grand architectural tour and fine Omani dining at Al Mouj Marina." }
        },
        {
          day: 5,
          title: { ar: "قلاع نزوى وبهلاء التاريخية", en: "Nizwa & Bahla Citadel Wonders" },
          details: { ar: "قلاع أثرية منيعة، سوق الفضة، وقرية مسفاة العبريين بنظام الفلج المعلق.", en: "UNESCO adobe castles and historic mountain mud hamlet of Misfat." }
        },
        {
          day: 6,
          title: { ar: "الجبل الأخضر وجبل شمس", en: "High Hajar Plateaus & Grand Canyon" },
          details: { ar: "مدرجات الرمان والورد الجبلي، ثم الإشراف على الشرفة الصخرية العظمى لجبل شمس.", en: "Rosewater cliffside orchards and Arabia’s most vertiginous canyon rim." }
        },
        {
          day: 7,
          title: { ar: "رمال وهيبة: حياة البادية والنجوم", en: "Wahiba Sands Desert Odyssey" },
          details: { ar: "تجربة حياة الصحراء، ركوب الخيل والإبل، والتخييم الفلكي الفاخر تحت قبة المجرة.", en: "Desert dune surfing, Bedouin fireside kahwa, and dark sky stargazing." }
        },
        {
          day: 8,
          title: { ar: "وادي بني خالد وشواطئ صور", en: "Wadi Bani Khalid & Coastal Sur" },
          details: { ar: "السباحة في برك المياه الفيروزية الطبيعية وزيارة أحواض صناعة السفن الخشبية بصور.", en: "Swim in emerald oasis canyon followed by artisan dhow boatyards in Sur." }
        },
        {
          day: 9,
          title: { ar: "مسندم: مضيق خور شم والدلافين", en: "Musandam: Khor Sham Fjords & Dolphins" },
          details: { ar: "الانتقال إلى خصب والإبحار بسفينة الداو التراثية في مضائق نرويج الشرق مع أسراب الدلافين.", en: "Flight to Khasab for full-day fjord cruise accompanied by wild dolphins." }
        },
        {
          day: 10,
          title: { ar: "التجديف والغطس وختام الدورة العمانية", en: "Kayaking, Snorkeling & Farewell Kahwa" },
          details: { ar: "السباحة في جزيرة التلغراف وشراء الهدايا التراثية وتوديع أرض الأصالة.", en: "Snorkeling crystal marine reefs and farewell Omani coffee ceremony." }
        }
      ]
    }
  ],

  /* ==========================================================================
     أشهر معالم سلطنة عُمان (الوديان، الكهوف، الأسواق التجارية، الأراضي الزراعية)
     مع درجات حرارة كل منطقة والمعلومات التفصيلية
     ========================================================================== */
  placesCategories: [
    {
      id: "all",
      label: { ar: "جميع المعالم", en: "All Landmarks" },
      icon: "sparkles",
      count: 24
    },
    {
      id: "wadis",
      label: { ar: "خانة الوديان", en: "Wadis & Valleys" },
      icon: "waves",
      badge: { ar: "شلالات وبحيرات عذبة", en: "Waterfalls & Freshwater Pools" },
      count: 6
    },
    {
      id: "caves",
      label: { ar: "خانة الكهوف", en: "Mystic Caves" },
      icon: "mountain",
      badge: { ar: "عجائب جيولوجية تحت الأرض", en: "Subterranean Geological Wonders" },
      count: 6
    },
    {
      id: "souqs",
      label: { ar: "خانة الأسواق التجارية", en: "Souqs & Markets" },
      icon: "shopping-bag",
      badge: { ar: "تراث، بخور، وفضة خالصة", en: "Heritage, Frankincense & Silver" },
      count: 6
    },
    {
      id: "agriculture",
      label: { ar: "خانة الأراضي الزراعية", en: "Agricultural Lands" },
      icon: "leaf",
      badge: { ar: "مدرجات ورد، نخيل، وبساتين نارجيل", en: "Terraces, Palms & Tropical Orchards" },
      count: 6
    }
  ],

  iconicPlaces: [
    /* ------------------------------------------------------------------------
       1. خانة الوديان (Wadis & Canyons)
       ------------------------------------------------------------------------ */
    {
      id: "place-wadi-darbat",
      category: "wadis",
      name: {
        ar: "وادي دربات",
        en: "Wadi Darbat"
      },
      region: {
        ar: "محافظة ظفار — ولاية طاقة",
        en: "Dhofar Governorate — Wilayat Taqah"
      },
      temperature: {
        val: "22°C",
        display: {
          ar: "٢٢°م • رذاذ منعش وضباب استوائي",
          en: "22°C • Refreshing Mist & Monsoon Fog"
        }
      },
      elevation: { ar: "٢٥٠ م عن سطح البحر", en: "250m Elevation" },
      badge: { ar: "شلالات وبحيرات خضراء", en: "Cascades & Emerald Lake" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Wadi_Darbat_salalah_1.jpg/960px-Wadi_Darbat_salalah_1.jpg",
      description: {
        ar: "أيقونة الطبيعة في جنوب عُمان؛ يتفجر في موسم الخريف بشلالات شاهقة تصب في بحيرة ممتدة بين غابات التين البري، مع إمكانية استئجار قوارب التجديف بين الضباب.",
        en: "The crown jewel of Dhofar's monsoon, boasting cascading waterfalls, an expansive emerald lake flanked by wild fig forests, and gentle paddle boat tours amidst misty clouds."
      },
      highlights: [
        { ar: "قوارب كاياك وتجديف", en: "Kayaking & Boats" },
        { ar: "شلال دربات المتدفق", en: "Darbat Cascades" },
        { ar: "أشجار التين البري", en: "Wild Fig Groves" }
      ],
      bestTime: { ar: "يوليو إلى سبتمبر (موسم الخريف)", en: "July to September (Khareef)" }
    },
    {
      id: "place-wadi-shab",
      category: "wadis",
      name: {
        ar: "وادي شاب",
        en: "Wadi Shab"
      },
      region: {
        ar: "محافظة جنوب الشرقية — نيابة طيوي",
        en: "South Sharqiyah — Tiwi"
      },
      temperature: {
        val: "25°C",
        display: {
          ar: "٢٥°م • مشمس ومعتدل",
          en: "25°C • Mild & Sunny"
        }
      },
      elevation: { ar: "٥٠ م عن سطح البحر", en: "50m Elevation" },
      badge: { ar: "مغامرة الكهف والشلال السري", en: "Secret Cave & Hidden Waterfall" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Wadi_Shab_1.jpg/960px-Wadi_Shab_1.jpg",
      description: {
        ar: "مضيق مائي ساحر بين جدران صخرية شاهقة، يتطلب عبور قارب خفيف ومسار مشي ممتع بين بساتين النخيل ينتهي بالسباحة داخل صدع صخري نحو شلال داخلي مذهل.",
        en: "A breathtaking canyon featuring serene turquoise pools. A short boat ferry and scenic hike lead to swim-through rock crevices opening into a mystical submerged cave waterfall."
      },
      highlights: [
        { ar: "السباحة في الكهف المخفي", en: "Hidden Cave Swim" },
        { ar: "برك فيروزية نقية", en: "Turquoise Pools" },
        { ar: "مسار مشي جبلي", en: "Gorge Hiking" }
      ],
      bestTime: { ar: "طوال العام (أكتوبر إلى إبريل مثالي)", en: "Year-Round (Best Oct–Apr)" }
    },
    {
      id: "place-wadi-bani-khalid",
      category: "wadis",
      name: {
        ar: "وادي بني خالد",
        en: "Wadi Bani Khalid"
      },
      region: {
        ar: "محافظة شمال الشرقية",
        en: "North Sharqiyah Governorate"
      },
      temperature: {
        val: "24°C",
        display: {
          ar: "٢٤°م • مياه نقية ونسيم عليل",
          en: "24°C • Crystal Springs & Breeze"
        }
      },
      elevation: { ar: "٦٥٠ م عن سطح البحر", en: "650m Elevation" },
      badge: { ar: "واحة دائمة الجريان", en: "Perennial Oasis" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Wadi_Bani_Khalid%2C_Om%C3%A1n%2C_2024-08-17%2C_DD_36-42_PAN.jpg/960px-Wadi_Bani_Khalid%2C_Om%C3%A1n%2C_2024-08-17%2C_DD_36-42_PAN.jpg",
      description: {
        ar: "واحة استثنائية دائمة الجريان لا تنقطع مياهها طوال العام؛ برك مائية زمردية واسعة تحيط بها أشجار النخيل، وتضم في أعلاها كهف مقل الاستكشافي وممرات مائية عذبة.",
        en: "A world-renowned perennial oasis where warm turquoise waters flow unceasingly through sheer white limestone canyons, surrounded by lush date palms and subterranean caverns."
      },
      highlights: [
        { ar: "سباحة عائلية مريحة", en: "Family-Friendly Swimming" },
        { ar: "كهف مقل الجيولوجي", en: "Muqal Cave Exploration" },
        { ar: "جلسات واستراحات طبيعية", en: "Scenic Rest Cabins" }
      ],
      bestTime: { ar: "طوال العام", en: "All Year Round" }
    },
    {
      id: "place-wadi-dayqah",
      category: "wadis",
      name: {
        ar: "وادي ضيقة وأكبر سد مائي",
        en: "Wadi Dayqah Dam & Canyon"
      },
      region: {
        ar: "محافظة مسقط — ولاية قريات",
        en: "Muscat Governorate — Qurayyat"
      },
      temperature: {
        val: "26°C",
        display: {
          ar: "٢٦°م • نسيم جبلي رطب ولطيف",
          en: "26°C • Refreshing Mountain Breeze"
        }
      },
      elevation: { ar: "١٨٠ م عن سطح البحر", en: "180m Elevation" },
      badge: { ar: "أضخم خزان مائي في عُمان", en: "Largest Reservoir Dam in Oman" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Wadi_Dayqah_Dam_-_lake.jpg/960px-Wadi_Dayqah_Dam_-_lake.jpg",
      description: {
        ar: "أحد أروع المشاريع الهندسية والطبيعية في عُمان؛ يحتجز سداً ضخماً بحيرة مائية عملاقة بين جبال صخرية شاهقة، مع حدائق ومنتزهات خلابة تناسب العائلات وعشاق المشي.",
        en: "Oman’s grandest engineering marvel surrounded by natural drama, holding 100 million cubic meters in a mirror lake enclosed by sheer mountain cliffs with family parks."
      },
      highlights: [
        { ar: "إطلالات بانورامية على السد", en: "Panoramic Dam Vistas" },
        { ar: "حدائق ومنتزهات شاسعة", en: "Landscaped Gardens" },
        { ar: "قوارب تجديف عائلية", en: "Family Boating" }
      ],
      bestTime: { ar: "أكتوبر إلى إبريل", en: "October to April" }
    },
    {
      id: "place-snake-gorge",
      category: "wadis",
      name: {
        ar: "مضيق الثعابين (وادي بني عوف)",
        en: "Snake Gorge (Wadi Bani Awf)"
      },
      region: {
        ar: "محافظة جنوب الباطنة — الرستاق",
        en: "South Batinah — Al Rustaq"
      },
      temperature: {
        val: "19°C",
        display: {
          ar: "١٩°م • برودة الجروف الصخرية العميقة",
          en: "19°C • Cool Deep Canyon Shade"
        }
      },
      elevation: { ar: "١,٢٠٠ م عن سطح البحر", en: "1,200m Elevation" },
      badge: { ar: "قمة الإثارة والمغامرة", en: "Ultimate Canyoneering Adventure" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Snake_Gorge_2.jpg/960px-Snake_Gorge_2.jpg",
      description: {
        ar: "الوجهة الأولى لعشاق سياحة المغامرات؛ صدع جبلي ضيق بين جدران عمودية تتجاوز ١٠٠ متر، يتطلب النزول بالحبال، القفز في برك المياه الجبلية، والتزحلق عبر الصخور الملساء.",
        en: "Arabia’s premier canyoning frontier: a vertiginous slot canyon flanked by 100-meter cliffs requiring abseiling, natural waterslides, and daring plunge-pool jumps."
      },
      highlights: [
        { ar: "نزول بالحبال وتسلّق", en: "Abseiling & Rappelling" },
        { ar: "قفز وتزحلق في البرك", en: "Pool Jumps & Slides" },
        { ar: "تجربة برفقة مرشدين محترفين", en: "Guided Expert Treks" }
      ],
      bestTime: { ar: "نوفمبر إلى مارس (في الأيام المشمسة والجافة)", en: "November to March (Dry Days)" }
    },
    {
      id: "place-wadi-al-hawqayn",
      category: "wadis",
      name: {
        ar: "وادي الحوقين والشلالات الدائمة",
        en: "Wadi Al Hawqayn Waterfalls"
      },
      region: {
        ar: "محافظة جنوب الباطنة — ولاية الرستاق",
        en: "South Batinah — Al Rustaq"
      },
      temperature: {
        val: "25°C",
        display: {
          ar: "٢٥°م • شلالات متدفقة ونسيم مائي",
          en: "25°C • Flowing Falls & Pleasant Air"
        }
      },
      elevation: { ar: "١٥٠ م عن سطح البحر", en: "150m Elevation" },
      badge: { ar: "شلالات دائمة وعيون مياه", en: "Perennial Waterfalls & Springs" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/%D8%B4%D9%84%D8%A7_%D8%A7%D9%84%D8%AD%D9%88%D9%82%D9%8A%D9%86.jpg/960px-%D8%B4%D9%84%D8%A7_%D8%A7%D9%84%D8%AD%D9%88%D9%82%D9%8A%D9%86.jpg",
      description: {
        ar: "يشتهر بتدفق مياهه المستمرة طوال فصول السنة وتكويناته الصخرية البديعة التي تشكل شلالات متدرجة وبحيرات سباحة واسعة تظللها بساتين النخيل العمانية الوارفة.",
        en: "Celebrated for cascades that surge year-round, sculpting smooth travertine terraces and refreshing plunge pools surrounded by thick date palm oases."
      },
      highlights: [
        { ar: "شلالات مائية دائمة", en: "Continuous Cascades" },
        { ar: "جلسات تخييم مظللة", en: "Shaded Picnic Spots" },
        { ar: "ينابيع كبريتية علاجية", en: "Mineral Springs" }
      ],
      bestTime: { ar: "طوال العام", en: "All Year Round" }
    },

    /* ------------------------------------------------------------------------
       2. خانة الكهوف (Mystic Caves)
       ------------------------------------------------------------------------ */
    {
      id: "place-al-hoota-cave",
      category: "caves",
      name: {
        ar: "كهف الهوتة وقطار الأعماق",
        en: "Al Hoota Cave & Underground Train"
      },
      region: {
        ar: "محافظة الداخلية — ولاية الحمراء",
        en: "Ad Dakhiliyah — Wilayat Al Hamra"
      },
      temperature: {
        val: "18°C",
        display: {
          ar: "١٨°م • رطوبة معتدلة وجو بارد ثابت",
          en: "18°C • Stable Cool Cave Microclimate"
        }
      },
      elevation: { ar: "٨٠٠ م عن سطح البحر", en: "800m Elevation" },
      badge: { ar: "عمره مليوني عام ومجهز بقطار", en: "2 Million Years Old + Rail Access" },
      image: "https://upload.wikimedia.org/wikipedia/commons/9/9d/Hoota-entrance.jpg",
      description: {
        ar: "أحد أشهر كهوف العالم المجهزة سياحياً تحت سفح جبل شمس؛ يمتد لـ ٥ كيلومترات ويضم بحيرة جوفية تحتضن الأسماك العمياء النادرة، مع مسار إضاءة متطور وتجربة ركوب قطار كهربائي.",
        en: "Over 2 million years old, this subterranean marvel features a 5km cavern system, an underground lake home to rare blind cavefish (Garra barreimiae), and a dedicated electric train."
      },
      highlights: [
        { ar: "قطار كهربائي عصري داخل الكهف", en: "Subterranean Electric Train" },
        { ar: "صواعد وهوابط كلسية نادرة", en: "Spectacular Stalactites" },
        { ar: "بحيرة جوفية وأسماك عمياء", en: "Underground Lake & Blind Fish" }
      ],
      bestTime: { ar: "طوال العام (درجة الحرارة ثابتة)", en: "Year-Round (Constant 18°C)" }
    },
    {
      id: "place-majlis-al-jinn",
      category: "caves",
      name: {
        ar: "كهف مجلس الجن (هضبة سلمى)",
        en: "Majlis Al Jinn (Selma Plateau)"
      },
      region: {
        ar: "محافظة مسقط — هضبة سلمى",
        en: "Muscat Governorate — Selma Plateau"
      },
      temperature: {
        val: "16°C",
        display: {
          ar: "١٦°م • هواء جبلي بارد في الأعماق",
          en: "16°C • Crisp Subterranean Cool"
        }
      },
      elevation: { ar: "١,٣٨٠ م عن سطح البحر", en: "1,380m Elevation" },
      badge: { ar: "ثاني أضخم كهف في العالم", en: "World's 2nd Largest Cave Chamber" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Majlis_al_Jinn_-_Climbers_peer_into_the_cave.jpg/960px-Majlis_al_Jinn_-_Climbers_peer_into_the_cave.jpg",
      description: {
        ar: "معجزة جيولوجية كبرى؛ حجرة عملاقة تتسع لأكثر من ٤٠ طائرة بوينج ٧٤٧! لا يُدخل إليه إلا بالنزول العمودي بالحبال لأكثر من ١٢٠ متراً عبر فتحات السقف الطبيعية التي ترسل حزم ضوء سحرية.",
        en: "One of planet Earth's largest single cave chambers by volume—spacious enough to house four Boeing 747s. Sunlight pierces through ceiling holes into a 120-meter sheer vertical abyss."
      },
      highlights: [
        { ar: "هبوط عمودي بالحبال ١٢٠م", en: "120m Free-Hang Abseil" },
        { ar: "أشعة الضوء الإلهية الساقطة", en: "Sunbeam Light Columns" },
        { ar: "أعظم تحديات الاستكشاف العالمي", en: "World-Class Spelunking" }
      ],
      bestTime: { ar: "أكتوبر إلى مارس (برفقة فرق مرخصة)", en: "October to March (Licensed Tours)" }
    },
    {
      id: "place-marnif-cave",
      category: "caves",
      name: {
        ar: "كهف المرنيف ونوافير المغسيل",
        en: "Marnif Cave & Mughsail Blowholes"
      },
      region: {
        ar: "محافظة ظفار — غرب صلالة",
        en: "Dhofar Governorate — West Salalah"
      },
      temperature: {
        val: "23°C",
        display: {
          ar: "٢٣°م • رذاذ الأمواج ونسيم البحر",
          en: "23°C • Ocean Spray & Marine Breeze"
        }
      },
      elevation: { ar: "٣٠ م عن سطح البحر", en: "30m Elevation" },
      badge: { ar: "نوافير رذاذ تندفع لـ ٣٠ متراً", en: "30m Natural Ocean Blowholes" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Marneef_Cave.jpg/960px-Marneef_Cave.jpg",
      description: {
        ar: "كهف مفتوح من الحجر الجيري العتيق يطل مباشرة على أمواج بحر العرب الهادرة، وتتصل به فتحات صخرية تنفث رذاذ المحيط للأعلى بقوة هائلة لارتفاع ٣٠ متراً مصحوباً بدوي مهيب.",
        en: "A monumental open limestone cave overlooking the roaring Arabian Sea, fronted by natural blowout fissures that blast sea mist up to 30 meters into the air with thunderous power."
      },
      highlights: [
        { ar: "اندفاع رذاذ النوافير الطبيعية", en: "Dramatic Sea Blowholes" },
        { ar: "ممشى معلق فوق الجروف", en: "Cliffside Walkways" },
        { ar: "إطلالات بحرية استثنائية", en: "Sweeping Coastal Panoramas" }
      ],
      bestTime: { ar: "يونيو إلى سبتمبر لقوة النوافير ورذاذ الخريف", en: "June to September (Peak Surge)" }
    },
    {
      id: "place-teeq-cave",
      category: "caves",
      name: {
        ar: "كهف طيق وحفرة طوي أعتير",
        en: "Teeq Cave & Tawi Atair Sinkhole"
      },
      region: {
        ar: "محافظة ظفار — جبال سمحان",
        en: "Dhofar — Jebel Samhan"
      },
      temperature: {
        val: "21°C",
        display: {
          ar: "٢١°م • ضباب خريفي رطب وبارد",
          en: "21°C • Cool Mist & Fresh Mountain Air"
        }
      },
      elevation: { ar: "٨٥٠ م عن سطح البحر", en: "850m Elevation" },
      badge: { ar: "أضخم حفر الإذابة في العالم", en: "World-Class Megasinkhole" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Tawi_Atayr_Dhofar_Oman.jpg/960px-Tawi_Atayr_Dhofar_Oman.jpg",
      description: {
        ar: "واحدة من أعمق وأضخم حفر الإذابة الجيولوجية على وجه الأرض بحجم يتجاوز ٩٠ مليون متر مكعب؛ يقود قاعها إلى كهف طيق العملاق الذي تتدفق فيه مياه الشلالات أثناء الخريف وتستوطنه طيور نادرة.",
        en: "Among the planet's deepest sinkholes dropping over 211 meters into ancient subterranean chambers, housing the vast Teeq Cave where monsoon torrents vanish into earth."
      },
      highlights: [
        { ar: "عمق جيولوجي هائل (٢١١ متراً)", en: "211-meter Sheer Drop" },
        { ar: "تجاويف وغرف كهفية ضخمة", en: "Immense Caverns" },
        { ar: "ملاذ للطيور والنسور النادرة", en: "Rare Bird Sanctuary" }
      ],
      bestTime: { ar: "يوليو إلى أكتوبر", en: "July to October" }
    },
    {
      id: "place-muqal-cave",
      category: "caves",
      name: {
        ar: "كهف مقل الجوفي",
        en: "Muqal Cave"
      },
      region: {
        ar: "محافظة شمال الشرقية — وادي بني خالد",
        en: "North Sharqiyah — Wadi Bani Khalid"
      },
      temperature: {
        val: "20°C",
        display: {
          ar: "٢٠°م • هواء كهفي رطب وتدفق مائي",
          en: "20°C • Humid Underground Atmosphere"
        }
      },
      elevation: { ar: "٧٠٠ م عن سطح البحر", en: "700m Elevation" },
      badge: { ar: "منبع الينابيع الفيروزية", en: "Cradle of Oasis Springs" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Miqil_Cave_1.jpg/960px-Miqil_Cave_1.jpg",
      description: {
        ar: "يقع في أعلى منحدرات وادي بني خالد؛ يتميز بمدخل صخري ضيق يقود إلى دهاليز تحت أرضية تسمع فيها خرير المياه الجوفية التي تغذي برك الوادي وتزدان جدرانه بتشكيلات كلسية نادرة.",
        en: "Nestled high up Wadi Bani Khalid, this subterranean labyrinth resonates with the rush of hidden groundwater channels that replenish the canyon's turquoise pools."
      },
      highlights: [
        { ar: "خرير مياه جوفية نقية", en: "Subterranean Streams" },
        { ar: "تشكيلات صخرية بلورية", en: "Crystal Limestone Formations" },
        { ar: "إطلالة بانورامية على الوادي", en: "Wadi Valley Overlook" }
      ],
      bestTime: { ar: "طوال العام", en: "All Year Round" }
    },
    {
      id: "place-jebel-shams-caves",
      category: "caves",
      name: {
        ar: "كهوف جبل شمس وقرية ساب بني خميس",
        en: "Jebel Shams Cliffs & Canyon Caves"
      },
      region: {
        ar: "محافظة الداخلية — قمة جبل شمس",
        en: "Ad Dakhiliyah — Jebel Shams Peak"
      },
      temperature: {
        val: "14°C",
        display: {
          ar: "١٤°م • برودة القمم الجبلية الشاهقة",
          en: "14°C • Crisp High-Alpine Temperature"
        }
      },
      elevation: { ar: "١,٩٠٠ م عن سطح البحر", en: "1,900m Elevation" },
      badge: { ar: "كهوف معلقة على حافة الكانيون", en: "Suspended Rim Caves" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Jebel_Shams_Canyon_2.jpg/960px-Jebel_Shams_Canyon_2.jpg",
      description: {
        ar: "كهوف وتجاويف جبلية معلقة على جدران أخدود جبل شمس العظيم، نحتتها الطبيعة واعتمد عليها السكان القدماء لمئات السنين لحفظ الحبوب والمياه والوقاية من زمهرير الشتاء.",
        en: "Historic troglodyte caves carved into the vertical precipice of Arabia's Grand Canyon, historically sheltering remote mountain villagers alongside the famous Balcony Walk."
      },
      highlights: [
        { ar: "مسار شرفة جبل شمس (Balcony Walk)", en: "Balcony Rim Trail" },
        { ar: "قرية ساب بني خميس التاريخية", en: "Abandoned Cliff Hamlet" },
        { ar: "أعمق إطلالة في شبه الجزيرة", en: "Arabia's Deepest Canyon View" }
      ],
      bestTime: { ar: "طوال العام (الصيف بارد ومعتدل)", en: "Year-Round (Cool Summer Haven)" }
    },

    /* ------------------------------------------------------------------------
       3. خانة الأسواق التجارية والتراثية (Souqs & Markets)
       ------------------------------------------------------------------------ */
    {
      id: "place-mutrah-souq",
      category: "souqs",
      name: {
        ar: "سوق مطرح التاريخي (سوق الظلام)",
        en: "Historic Mutrah Souq (Al-Thalam)"
      },
      region: {
        ar: "محافظة مسقط — كورنيش مطرح",
        en: "Muscat Governorate — Mutrah Waterfront"
      },
      temperature: {
        val: "26°C",
        display: {
          ar: "٢٦°م • نسيم الكورنيش البحري العليل",
          en: "26°C • Gentle Coastal Harbor Breeze"
        }
      },
      elevation: { ar: "مستوى سطح البحر", en: "Sea Level" },
      badge: { ar: "أقدم وأعرق أسواق الخليج العربي", en: "Oldest Trading Souq in the Gulf" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Oman%2C_Muscat%2C_Muttrah_Souq.jpg/960px-Oman%2C_Muscat%2C_Muttrah_Souq.jpg",
      description: {
        ar: "قلب مسقط التجاري العريق؛ أزقة ضيقة مسقوفة بأخشاب الصندل المزخرفة، تفوح بعبير اللبان العماني والبخور والزعفران، وتعرض الخناجر الفضية المرصعة، المنسوجات، والتحف التراثية النادرة.",
        en: "One of the oldest trading markets in the Arab world: a labyrinth of winding cedar-roofed alleyways infused with the aroma of sacred frankincense, antique silver khanjars, and Kashmiri silks."
      },
      highlights: [
        { ar: "صاغة الفضة والخناجر العمانية", en: "Handcrafted Silver & Khanjars" },
        { ar: "أكشاك اللبان الحوجري والبخور", en: "Royal Frankincense & Myrrh" },
        { ar: "مقاهي الكورنيش والشاي بالكرك", en: "Seaside Karak Cafes" }
      ],
      bestTime: { ar: "أكتوبر إلى إبريل (الفترة المسائية)", en: "October to April (Evening Hours)" }
    },
    {
      id: "place-nizwa-souq",
      category: "souqs",
      name: {
        ar: "سوق نزوى التراثي ومزاد الجمعة",
        en: "Nizwa Heritage Souq & Friday Auction"
      },
      region: {
        ar: "محافظة الداخلية — ولاية نزوى",
        en: "Ad Dakhiliyah — Nizwa Fort Plaza"
      },
      temperature: {
        val: "25°C",
        display: {
          ar: "٢٥°م • جاف ومشمس ومعتدل",
          en: "25°C • Mild Sunny Desert Climate"
        }
      },
      elevation: { ar: "٤٩٠ م عن سطح البحر", en: "490m Elevation" },
      badge: { ar: "مزاد الأغنام والحلوى العمانية", en: "Friday Livestock Auction & Halwa" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Oman%2C_Nizwa%2C_Souq_%28Basar%29.jpg/960px-Oman%2C_Nizwa%2C_Souq_%28Basar%29.jpg",
      description: {
        ar: "يمتد في ظلال قلعة نزوى الشامخة؛ يشتهر بمزاد الأغنام والخيول التراثي فجر كل جمعة، ومصانع الحلوى العمانية بالزعفران وماء الورد، وأسواق الفخار والحرف اليدوية الأصيلة.",
        en: "Adjacent to Nizwa Fort, this vibrant cultural marketplace is legendary for its dawn Friday livestock bidding ring, authentic clay pottery, and multi-generational Omani halwa masters."
      },
      highlights: [
        { ar: "حضور مزاد الأغنام فجر الجمعة", en: "Dawn Friday Livestock Auction" },
        { ar: "تذوق الحلوى الساخنة بالطاسة", en: "Warm Omani Halwa Tasting" },
        { ar: "دكاكين الفخار والنحاسيات", en: "Artisan Copper & Pottery" }
      ],
      bestTime: { ar: "طوال العام (صباح الجمعة استثنائي)", en: "Year-Round (Peak Friday Mornings)" }
    },
    {
      id: "place-haffa-souq",
      category: "souqs",
      name: {
        ar: "سوق الحافة التراثي للبخور",
        en: "Al Haffa Frankincense Souq"
      },
      region: {
        ar: "محافظة ظفار — الواجهة البحرية لصلالة",
        en: "Dhofar Governorate — Salalah Beach"
      },
      temperature: {
        val: "24°C",
        display: {
          ar: "٢٤°م • رذاذ الخريف العليل واللطيف",
          en: "24°C • Gentle Khareef Mist & Sea Air"
        }
      },
      elevation: { ar: "مستوى سطح البحر", en: "Sea Level" },
      badge: { ar: "عاصمة تجارة اللبان الحوجري", en: "Imperial Frankincense Capital" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Oman%2C_Salalah%2C_Haffa_Souq_%28Souq_al-Hosn%29%2C_Frankincense.jpg/960px-Oman%2C_Salalah%2C_Haffa_Souq_%28Souq_al-Hosn%29%2C_Frankincense.jpg",
      description: {
        ar: "المقصد الأول في صلالة لاقتناء أرقى أنواع اللبان الحوجري الأبيض، المباخر الظفارية الفخارية الملونة، خلطات العطور الشرقية، والأزياء الظفارية التقليدية بجوار شاطئ الحافة.",
        en: "The historic seaside bazaar where travelers source the highest culinary and burning grades of Boswellia sacra resin, colorful Dhofari clay burners, and bespoke perfumed attars."
      },
      highlights: [
        { ar: "أجود حبات اللبان الحوجري النقي", en: "Grade-1 Royal Green Hojari Resin" },
        { ar: "المباخر الفخارية المزخرفة يدوياً", en: "Hand-Carved Clay Burners" },
        { ar: "قريب من شاطئ الحافة وقصر الحصن", en: "Steps from Al Haffa Beach" }
      ],
      bestTime: { ar: "يونيو إلى سبتمبر وموسم الشتاء", en: "June to September & Winter" }
    },
    {
      id: "place-bahla-souq",
      category: "souqs",
      name: {
        ar: "سوق بهلاء القديم وواحة الخزف",
        en: "Bahla Historic Souq & Potteries"
      },
      region: {
        ar: "محافظة الداخلية — بهلاء",
        en: "Ad Dakhiliyah — Bahla Fortress"
      },
      temperature: {
        val: "25°C",
        display: {
          ar: "٢٥°م • مشمس ومعتدل",
          en: "25°C • Pleasant Sunny Oasis"
        }
      },
      elevation: { ar: "٥١٠ م عن سطح البحر", en: "510m Elevation" },
      badge: { ar: "مهد الفخار المسوّر باليونسكو", en: "UNESCO Mudbrick Craft Haven" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Bahla_Fort.jpg/960px-Bahla_Fort.jpg",
      description: {
        ar: "سوق طيني تقليدي بجوار قلعة بهلاء المسوّرة؛ يتميز بأفران الفخار اليدوية التي تناقل أسرارها الحرفيون لآلاف السنين، ومحلات الخناجر، وتجارة التمور المحلية في أجواء تاريخية.",
        en: "A historic adobe bazaar embracing Bahla’s UNESCO-inscribed 12km fort walls, renowned for 3,000-year-old traditional woodfired ceramic kilns and hand-hammered daggers."
      },
      highlights: [
        { ar: "ورش صناعة الفخار اليدوية", en: "Master Ceramic Kilns" },
        { ar: "أروقة وسقائف الطين التراثية", en: "Historic Adobe Arcades" },
        { ar: "تجربة فريدة بجوار قلعة بهلاء", en: "UNESCO World Heritage Setting" }
      ],
      bestTime: { ar: "أكتوبر إلى إبريل", en: "October to April" }
    },
    {
      id: "place-rustaq-souq",
      category: "souqs",
      name: {
        ar: "سوق الرستاق القديم (أبو ثمانية)",
        en: "Al Rustaq Traditional Souq (Abu Thamanya)"
      },
      region: {
        ar: "محافظة جنوب الباطنة — الرستاق",
        en: "South Batinah — Al Rustaq"
      },
      temperature: {
        val: "26°C",
        display: {
          ar: "٢٦°م • دافئ ومعتدل",
          en: "26°C • Warm & Pleasant Breeze"
        }
      },
      elevation: { ar: "٣٠٠ م عن سطح البحر", en: "300m Elevation" },
      badge: { ar: "سوق التمور والعسل الجبلي", en: "Mountain Honey & Date Auctions" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Entrance_to_the_old_Rustaq_souq.jpg/960px-Entrance_to_the_old_Rustaq_souq.jpg",
      description: {
        ar: "سوق شعبي أصيل يحتضنه التاريخ بجوار قلعة الرستاق وعين الكسفة؛ يشتهر بمزاد التمور العمانية الطازجة، بيع عسل السمر والسدر الجبلي النقي، والصناعات السعفية التراثية.",
        en: "An authentic living Omani community market near historic Rustaq Fort, famous for regional date harvests, pure mountain sidr honey, and woven palm frond handicrafts."
      },
      highlights: [
        { ar: "مزادات التمور والعسل البري", en: "Wild Mountain Honey & Dates" },
        { ar: "حرف السعفيات والصوف", en: "Palm Frond & Wool Crafts" },
        { ar: "قريب من ينابيع عين الكسفة الحارة", en: "Adjacent to Ain Al Kasfa Hot Springs" }
      ],
      bestTime: { ar: "نوفمبر إلى مارس", en: "November to March" }
    },
    {
      id: "place-mall-of-oman",
      category: "souqs",
      name: {
        ar: "مول عُمان والواجهة التجارية الحديثة",
        en: "Mall of Oman & Modern Shopping"
      },
      region: {
        ar: "محافظة مسقط — بوشر",
        en: "Muscat Governorate — Bawshar"
      },
      temperature: {
        val: "21°C",
        display: {
          ar: "٢١°م • تكييف داخلي فاخر ومثالي",
          en: "21°C • Luxury Climate-Controlled Interior"
        }
      },
      elevation: { ar: "٦٠ م عن سطح البحر", en: "60m Elevation" },
      badge: { ar: "أكبر وجهة تسوق وترفيه عصرية", en: "Oman's Premier Modern Destination" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Mall_of_Oman.jpg/960px-Mall_of_Oman.jpg",
      description: {
        ar: "الصرح التجاري الأكبر والأحدث في سلطنة عُمان؛ يضم مئات المتاجر العالمية الفاخرة، صالة ثلج داخلية عملاقة (Snow Oman)، وأرقى المطاعم والمقاهي العصرية.",
        en: "The sultanate’s flagship retail and entertainment destination, featuring the Middle East’s largest indoor snow park (Snow Oman), flagship global boutiques, and dining arcades."
      },
      highlights: [
        { ar: "منتزه ثلج عُمان الداخلي (Snow Oman)", en: "Snow Oman Indoor Snow Park" },
        { ar: "أكثر من ٣٥٠ متجراً عالمياً", en: "Over 350 Global Flagship Stores" },
        { ar: "مطاعم راقية وتجارب ترفيهية", en: "Fine Dining & Family Arcades" }
      ],
      bestTime: { ar: "طوال العام (ملاذ مثالي للأيام الحارة)", en: "All Year Round" }
    },

    /* ------------------------------------------------------------------------
       4. خانة الأراضي الزراعية والواحات (Agricultural Lands & Oases)
       ------------------------------------------------------------------------ */
    {
      id: "place-jebel-akhdar-terraces",
      category: "agriculture",
      name: {
        ar: "مدرجات الجبل الأخضر وبساتين الورد",
        en: "Jebel Akhdar Terraced Orchards"
      },
      region: {
        ar: "محافظة الداخلية — هضبة الجبل الأخضر",
        en: "Ad Dakhiliyah — Jebel Akhdar Plateau"
      },
      temperature: {
        val: "17°C",
        display: {
          ar: "١٧°م • نسيم جبلي عليل ومناخ متوسطي",
          en: "17°C • Crisp Mediterranean Mountain Air"
        }
      },
      elevation: { ar: "٢,٠٠٠ م عن سطح البحر", en: "2,000m Elevation" },
      badge: { ar: "مزارع الرمان وتقطير ماء الورد", en: "Pomegranate Orchards & Rosewater" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Jebel_Akhdar_view.jpg/960px-Jebel_Akhdar_view.jpg",
      description: {
        ar: "مصاطب حجرية معلقة على حواف الجبال الشاهقة، تشتهر بإنتاج أجود أنواع الرمان والجوز والخوخ، ومزارع الورد الجبلي التي تقطف في شهر إبريل لاستخلاص ماء الورد العماني في أفران الطين العتيقة.",
        en: "Century-old agricultural terraces carved into 2,000-meter cliffs. Famous for sweet pomegranates, walnuts, and Damask roses distilled into royal Omani rosewater in traditional mud kilns."
      },
      highlights: [
        { ar: "موسم تقطير ماء الورد في إبريل", en: "April Rose Harvest & Distillation" },
        { ar: "بساتين الرمان العماني الفاخر", en: "Imperial Pomegranate Orchards" },
        { ar: "مسار المشي بين القرى الأربع", en: "Four-Village Cliffside Walk" }
      ],
      bestTime: { ar: "مارس إلى سبتمبر (طقس صيفي بارد واستثنائي)", en: "March to September (Cool Summers)" }
    },
    {
      id: "place-misfat-al-abriyeen",
      category: "agriculture",
      name: {
        ar: "واحة وبساتين مسفاة العبريين",
        en: "Misfat Al Abriyeen Historic Oasis"
      },
      region: {
        ar: "محافظة الداخلية — ولاية الحمراء",
        en: "Ad Dakhiliyah — Wilayat Al Hamra"
      },
      temperature: {
        val: "22°C",
        display: {
          ar: "٢٢°م • ظلال وارفة وبرودة الأفلاج",
          en: "22°C • Shaded Date Palms & Spring Waters"
        }
      },
      elevation: { ar: "٩٠٠ م عن سطح البحر", en: "900m Elevation" },
      badge: { ar: "أفضل قرية سياحية في العالم (اليونسكو)", en: "UNWTO Best Tourism Village" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Misfah_%2814%29.JPG/960px-Misfah_%2814%29.JPG",
      description: {
        ar: "قرية زراعية أسطورية تحتضن بيوتاً طينية مشيدة فوق الصخور، تحفها مدرجات زراعية كثيفة ترويها مياه الأفلاج لإنتاج النخيل والليمون والموز والمانجو في بيئة هادئة تأسر الألباب.",
        en: "A fairy-tale mountain settlement of multi-story mudbrick houses perched atop sheer boulders, fed by an intricate falaj irrigation system that sustains terraced groves of mango, banana, and dates."
      },
      highlights: [
        { ar: "قنوات الفلج الحية المتدفقة", en: "Living Ancient Falaj Channels" },
        { ar: "نزل بيئية تراثية ساحرة", en: "Boutique Heritage Mud Lodges" },
        { ar: "بساتين الموز والليمون والبابايا", en: "Dense Tropical Fruit Groves" }
      ],
      bestTime: { ar: "طوال العام (أكتوبر إلى إبريل قمة الروعة)", en: "October to April" }
    },
    {
      id: "place-salalah-tropical-farms",
      category: "agriculture",
      name: {
        ar: "مزارع النارجيل والفواكه الاستوائية",
        en: "Salalah Coconut & Tropical Groves"
      },
      region: {
        ar: "محافظة ظفار — سهل صلالة الزراعي",
        en: "Dhofar Governorate — Salalah Plain"
      },
      temperature: {
        val: "24°C",
        display: {
          ar: "٢٤°م • نسيم استوائي رطب ومنعش",
          en: "24°C • Moist Tropical Sea Air"
        }
      },
      elevation: { ar: "٢٠ م عن سطح البحر", en: "20m Elevation" },
      badge: { ar: "أشجار جوز الهند الاستوائية والفافاي", en: "Lush Coconut Palms & Papaya Farms" },
      image: "https://upload.wikimedia.org/wikipedia/commons/7/7e/Coconut_trees_in_Salalah.jpg",
      description: {
        ar: "بساتين استوائية خضراء شاسعة تعانق شواطئ صلالة؛ تشتهر بأشجار النارجيل (جوز الهند) الشاهقة، مزارع الموز العماني، البابايا (الفافاي)، وقصب السكر مع أكشاك شعبية تقدم ماء جوز الهند البارد مباشرة.",
        en: "Vast coastal tropical plantations unique in the Arabian Peninsula, where soaring coconut palms yield fresh drinking water alongside sweet baby bananas, papayas, and sugarcane."
      },
      highlights: [
        { ar: "شرب ماء النارجيل الطازج من الشجرة", en: "Fresh Cold Coconut (Mashli) Water" },
        { ar: "مزارع الموز والفافاي المحلي", en: "Organic Omani Bananas & Papaya" },
        { ar: "ممشى المزارع والأكشاك التراثية", en: "Scenic Plantation Farm Stalls" }
      ],
      bestTime: { ar: "طوال العام (استثنائي في الخريف والشتاء)", en: "Year-Round (Peak Khareef)" }
    },
    {
      id: "place-falaj-daris-oasis",
      category: "agriculture",
      name: {
        ar: "واحة فلج دارس ومزارع نخيل نزوى",
        en: "Falaj Daris & Nizwa Date Oasis"
      },
      region: {
        ar: "محافظة الداخلية — نزوى",
        en: "Ad Dakhiliyah — Nizwa Oasis"
      },
      temperature: {
        val: "25°C",
        display: {
          ar: "٢٥°م • معتدل ومشمس تحت ظلال النخيل",
          en: "25°C • Mild & Shaded Microclimate"
        }
      },
      elevation: { ar: "٤٨٠ م عن سطح البحر", en: "480m Elevation" },
      badge: { ar: "تراث عالمي (اليونسكو) وأكبر فلج", en: "UNESCO World Heritage Falaj System" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Faladsch_daris_nizwa.jpg/960px-Faladsch_daris_nizwa.jpg",
      description: {
        ar: "أكبر فلج داؤودي في سلطنة عُمان والمدرج في قائمة التراث العالمي لليونسكو؛ يتدفق لمسافة كيلومترات ليغذي واحة خضراء ممتدة تضم أكثر من ٢٠ ألف نخلة من أندر التمور العمانية كالخلاص والفرض.",
        en: "The largest Dawoodi falaj in Oman and a UNESCO World Heritage treasure. Channels water from deep subterranean aquifers to nurture over 20,000 date palms across Nizwa’s historic oasis."
      },
      highlights: [
        { ar: "أكبر شبكة أفلاج مدرجة باليونسكو", en: "UNESCO Heritage Water Channels" },
        { ar: "منتزه طبيعي ومجرى سباحة مظلل", en: "Shaded Waterway & Park" },
        { ar: "أجود تمور الخلاص والفرض النزوانية", en: "World-Class Khalas Date Palms" }
      ],
      bestTime: { ar: "أكتوبر إلى إبريل", en: "October to April" }
    },
    {
      id: "place-wakan-village",
      category: "agriculture",
      name: {
        ar: "مدرجات قرية وكان وأزهار المشمش",
        en: "Wakan Mountain Terraces & Apricot Orchards"
      },
      region: {
        ar: "محافظة جنوب الباطنة — وادي مستل",
        en: "South Batinah — Wadi Mistal"
      },
      temperature: {
        val: "18°C",
        display: {
          ar: "١٨°م • طقس جبلي نقي ومعتدل",
          en: "18°C • Crisp Pure Alpine Air"
        }
      },
      elevation: { ar: "٢,٠٠٠ م عن سطح البحر", en: "2,000m Elevation" },
      badge: { ar: "قرية سحابية ومدرجات زهر المشمش", en: "Cloud Village & Apricot Blossoms" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Village_of_Wakan%2C_Oman.jpg/960px-Village_of_Wakan%2C_Oman.jpg",
      description: {
        ar: "قرية معلقة في السماء على ارتفاع ٢٠٠٠ متر في جبال الحجر الغربي؛ تشتهر بممشى حجري يصعد بين مدرجات بساتين المشمش، الخوخ، العنب والرمان التي تكتسي بالزهور البيضاء في لوحة ساحرة.",
        en: "Perched 2,000 meters high in the Western Hajar, Wakan is famed for its stepped stone trail climbing past apricot, peach, and pomegranate orchards bursting into white blossoms every spring."
      },
      highlights: [
        { ar: "تفتح أزهار المشمش في الربيع", en: "Spring Apricot Blossom Season" },
        { ar: "ممشى من ٧٠٠ درجة حجرية", en: "700-Step Scenic Mountain Stairway" },
        { ar: "إطلالات بانورامية على وادي مستل", en: "Spectacular Wadi Mistal Vistas" }
      ],
      bestTime: { ar: "فبراير إلى إبريل (موسم الإزهار)", en: "February to April (Blossom Season)" }
    },
    {
      id: "place-bahla-green-oasis",
      category: "agriculture",
      name: {
        ar: "واحة بهلاء الزراعية المسوّرة",
        en: "Bahla Walled Palm Oasis"
      },
      region: {
        ar: "محافظة الداخلية — ولاية بهلاء",
        en: "Ad Dakhiliyah — Bahla Historic Oasis"
      },
      temperature: {
        val: "25°C",
        display: {
          ar: "٢٥°م • مشمس ومعتدل في أحضان النخيل",
          en: "25°C • Mild & Sunny Oasis Climate"
        }
      },
      elevation: { ar: "٥٠٠ م عن سطح البحر", en: "500m Elevation" },
      badge: { ar: "واحة محصنة بسور طوله ١٢ كم", en: "Fortified Oasis with 12km Wall" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Bahla%2C_Oman.jpg/960px-Bahla%2C_Oman.jpg",
      description: {
        ar: "واحة غناء تحتضن آلاف أشجار النخيل المعمرة وأشجار الليمون والبرسيم، ترويها أفلاج تاريخية وتحميها أسوار طينية شيدت منذ عصور ما قبل الإسلام في تناغم مذهل بين الزراعة والتحصين.",
        en: "A lush UNESCO oasis harboring tens of thousands of date palms fed by ancient falaj irrigation, fully embraced by Bahla’s legendary 12-kilometer prehistoric defensive earthen wall."
      },
      highlights: [
        { ar: "نظام الأفلاج الزراعية القديمة", en: "Ancestral Falaj Irrigation" },
        { ar: "السور الدفاعي الطيني التاريخي", en: "12km Ancient Oasis Rampart" },
        { ar: "أشجار النخيل والليمون العماني", en: "Heirloom Dates & Omani Lime" }
      ],
      bestTime: { ar: "أكتوبر إلى إبريل", en: "October to April" }
    }
  ],

  mapPoints: [
    {
      id: "map-darbat",
      name: { ar: "وادي دربات", en: "Wadi Darbat" },
      category: "wadis",
      categoryName: { ar: "أودية وشلالات", en: "Wadis & Waterfalls" },
      governorate: { ar: "محافظة ظفار", en: "Dhofar Governorate", key: "dhofar" },
      lat: 17.1042,
      lng: 54.4533,
      temp: "22°C",
      tempDesc: { ar: "٢٢°م • رذاذ وضباب استوائي", en: "22°C • Misty Monsoon" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Wadi_Darbat_salalah_1.jpg/960px-Wadi_Darbat_salalah_1.jpg",
      badge: { ar: "شلالات وبحيرات خضراء", en: "Cascades & Emerald Lake" },
      description: { ar: "أيقونة طبيعة ظفار؛ بحيرة زمردية بين أشجار التين البري مع شلالات متدفقة وقوارب تجديف.", en: "Dhofar's iconic oasis with emerald lakes, cascading waterfalls, and kayaking amid mist." },
      highlights: [{ ar: "قوارب كاياك", en: "Kayaking" }, { ar: "شلال دربات", en: "Cascades" }, { ar: "طبيعة استوائية", en: "Lush Nature" }]
    },
    {
      id: "map-mughsail",
      name: { ar: "شاطئ المغسيل والنافورات", en: "Mughsail Beach & Blowholes" },
      category: "coast",
      categoryName: { ar: "شواطئ وبحار", en: "Coasts & Seas" },
      governorate: { ar: "محافظة ظفار", en: "Dhofar Governorate", key: "dhofar" },
      lat: 16.8797,
      lng: 53.7744,
      temp: "25°C",
      tempDesc: { ar: "٢٥°م • رذاذ أمواج منعش", en: "25°C • Sea Spray" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Al-Mughsail_-Salalah.jpg/960px-Al-Mughsail_-Salalah.jpg",
      badge: { ar: "نافورات بحرية طبيعية", en: "Natural Blowholes" },
      description: { ar: "تندفع أمواج بحر العرب بقوة عبر تجاويف الصخور الجيرية لتشكل نوافير مائية شاهقة.", en: "Ocean waves erupt up to 30 meters high through limestone fissures facing the Arabian Sea." },
      highlights: [{ ar: "نوافير طبيعية", en: "Blowholes" }, { ar: "كهف المرنيف", en: "Marneef Cave" }, { ar: "شاطئ رملي أبيض", en: "White Sands" }]
    },
    {
      id: "map-al-baleed",
      name: { ar: "منتزه البليد ومتحف اللبان", en: "Al-Baleed UNESCO & Museum" },
      category: "heritage",
      categoryName: { ar: "تراث وقلاع", en: "Heritage & Forts" },
      governorate: { ar: "محافظة ظفار", en: "Dhofar Governorate", key: "dhofar" },
      lat: 17.0064,
      lng: 54.1352,
      temp: "26°C",
      tempDesc: { ar: "٢٦°م • نسيم ساحلي", en: "26°C • Coastal Breeze" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Al_Baleed_Archaeological_Park.jpg/960px-Al_Baleed_Archaeological_Park.jpg",
      badge: { ar: "تراث عالمي (اليونسكو)", en: "UNESCO World Heritage" },
      description: { ar: "الميناء التجاري التاريخي الذي صدّر اللبان للعالم القديم، ويضم متحف أرض اللبان الشامل.", en: "Ancient maritime port of the frankincense trade route and maritime history museum." },
      highlights: [{ ar: "آثار الميناء القديم", en: "Ancient Port" }, { ar: "متحف أرض اللبان", en: "Frankincense Museum" }]
    },
    {
      id: "map-wadi-dawkah",
      name: { ar: "وادي دوكة (أشجار اللبان)", en: "Wadi Dawkah Frankincense Park" },
      category: "agriculture",
      categoryName: { ar: "واحات ومزارع", en: "Oases & Orchards" },
      governorate: { ar: "محافظة ظفار", en: "Dhofar Governorate", key: "dhofar" },
      lat: 17.3486,
      lng: 54.0674,
      temp: "27°C",
      tempDesc: { ar: "٢٧°م • هواء نجد الصحراوي", en: "27°C • Desert Border Air" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Oman%2C_Wadi_Dawkah%2C_Land_of_Frankincense.jpg/960px-Oman%2C_Wadi_Dawkah%2C_Land_of_Frankincense.jpg",
      badge: { ar: "شجرة اللبان الحوجري الأصيل", en: "Sacred Boswellia Trees" },
      description: { ar: "محمية طبيعية مدرجة باليونسكو تضم آلاف أشجار اللبان النادرة التي تنتج أجود صمغ بخور في العالم.", en: "Protected UNESCO natural reserve harboring thousands of ancient Boswellia sacra trees." },
      highlights: [{ ar: "أشجار لبان أثرية", en: "Ancient Trees" }, { ar: "جني اللبان الحي", en: "Resin Harvest" }]
    },
    {
      id: "map-haffa-souq",
      name: { ar: "سوق الحافة التراثي بصلالة", en: "Al-Haffa Heritage Souq" },
      category: "souqs",
      categoryName: { ar: "أسواق وتراث", en: "Souqs & Markets" },
      governorate: { ar: "محافظة ظفار", en: "Dhofar Governorate", key: "dhofar" },
      lat: 17.0051,
      lng: 54.0886,
      temp: "26°C",
      tempDesc: { ar: "٢٦°م • عبير البخور الظفاري", en: "26°C • Incense Breeze" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Oman%2C_Salalah%2C_Haffa_Souq_%28Souq_al-Hosn%29%2C_Frankincense.jpg/960px-Oman%2C_Salalah%2C_Haffa_Souq_%28Souq_al-Hosn%29%2C_Frankincense.jpg",
      badge: { ar: "عاصمة تجارة البخور واللبان", en: "Frankincense Bazaar" },
      description: { ar: "أشهر الأسواق التراثية بظفار لبيع اللبان الحوجري الملكي، العطور، والمباخر الفخارية اليدوية.", en: "Historic seaside bazaar famed for premium frankincense resin, perfume blends, and clay burners." },
      highlights: [{ ar: "لبان حوجري فاخر", en: "Hojari Resin" }, { ar: "مباخر فخارية", en: "Clay Burners" }]
    },
    {
      id: "map-tawi-atair",
      name: { ar: "حفرة طوي أعتير وكهف طيق", en: "Tawi Atair Sinkhole & Cave" },
      category: "caves",
      categoryName: { ar: "كهوف ومغامرات", en: "Caves & Wonders" },
      governorate: { ar: "محافظة ظفار", en: "Dhofar Governorate", key: "dhofar" },
      lat: 17.1122,
      lng: 54.5572,
      temp: "21°C",
      tempDesc: { ar: "٢١°م • عمق جيولوجي سحيق", en: "21°C • Deep Cavern Cool" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Tawi_Atayr_Dhofar_Oman.jpg/960px-Tawi_Atayr_Dhofar_Oman.jpg",
      badge: { ar: "أضخم حفر الإذابة الجيولوجية", en: "Gigantic Natural Sinkhole" },
      description: { ar: "إحدى أكبر حفر الإذابة في العالم بعمق يتجاوز ٢١٠ أمتار، تحتضن كهف طيق وملاذاً للطيور النادرة.", en: "One of the world's largest sinkholes, plunging 211m down into ancient subterranean chambers." },
      highlights: [{ ar: "عمق ٢١١ متراً", en: "211m Depth" }, { ar: "كهف طيق", en: "Taiq Cave" }]
    },
    {
      id: "map-salalah-farms",
      name: { ar: "مزارع صلالة والفواكه الاستوائية", en: "Salalah Tropical Fruit Farms" },
      category: "agriculture",
      categoryName: { ar: "واحات ومزارع", en: "Oases & Orchards" },
      governorate: { ar: "محافظة ظفار", en: "Dhofar Governorate", key: "dhofar" },
      lat: 17.0219,
      lng: 54.1208,
      temp: "26°C",
      tempDesc: { ar: "٢٦°م • نسيم النارجيل الاستوائي", en: "26°C • Coconut Groves" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Salalah_Fruit_Stand_2.jpg/960px-Salalah_Fruit_Stand_2.jpg",
      badge: { ar: "بساتين الموز والنارجيل والبابايا", en: "Coconut & Banana Oases" },
      description: { ar: "بساتين خضراء ممتدة على سواحل صلالة تنتج جوز الهند الطازج (المشبك) والموز والبابايا اللذيذة.", en: "Lush coastal plantations serving fresh chilled coconuts, sweet bananas, and papayas." },
      highlights: [{ ar: "ماء نارجيل طازج", en: "Fresh Coconut" }, { ar: "أكشاك فواكه شعبية", en: "Fruit Kiosks" }]
    },
    {
      id: "map-grand-mosque",
      name: { ar: "جامع السلطان قابوس الأكبر", en: "Sultan Qaboos Grand Mosque" },
      category: "heritage",
      categoryName: { ar: "تراث وقلاع", en: "Heritage & Forts" },
      governorate: { ar: "محافظة مسقط", en: "Muscat Governorate", key: "muscat" },
      lat: 23.5838,
      lng: 58.3887,
      temp: "26°C",
      tempDesc: { ar: "٢٦°م • مشمس ومعتدل", en: "26°C • Mild & Sunny" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Sultan_Qaboos_Grand_Mosque_%281%29.jpg/960px-Sultan_Qaboos_Grand_Mosque_%281%29.jpg",
      badge: { ar: "درة العمارة الإسلامية", en: "Islamic Architectural Marvel" },
      description: { ar: "تحفة معمارية بالرخام الهندي الأبيض وثريا كريستال بارتفاع ١٤ متراً وسجادة منسوجة يدوياً.", en: "Breathtaking modern Islamic landmark with hand-woven Persian carpet and Swarovski chandelier." },
      highlights: [{ ar: "ثريا كريستال عملاقة", en: "Crystal Chandelier" }, { ar: "حدائق إسلامية غناء", en: "Botanical Gardens" }]
    },
    {
      id: "map-mutrah",
      name: { ar: "سوق مطرح وكورنيش مطرح", en: "Mutrah Souq & Corniche" },
      category: "souqs",
      categoryName: { ar: "أسواق وتراث", en: "Souqs & Markets" },
      governorate: { ar: "محافظة مسقط", en: "Muscat Governorate", key: "muscat" },
      lat: 23.6198,
      lng: 58.5638,
      temp: "26°C",
      tempDesc: { ar: "٢٦°م • نسيم الكورنيش العليل", en: "26°C • Seafront Breeze" },
      image: "https://upload.wikimedia.org/wikipedia/commons/5/54/Mutrah_Corniche%2C_Muscat.JPG",
      badge: { ar: "سوق الظلام التاريخي", en: "Historic Arabian Souq" },
      description: { ar: "أحد أقدم أسواق العالم العربي؛ أزقة مسقوفة بالخشب القديم تضم متاجر الفضة والخناجر واللبان.", en: "One of the Arab world's oldest bazaars, selling antique khanjars, silver, and frankincense." },
      highlights: [{ ar: "فضيات وخناجر عمانية", en: "Silver & Khanjars" }, { ar: "ممشى الكورنيش البحري", en: "Harbor Promenade" }]
    },
    {
      id: "map-opera-house",
      name: { ar: "دار الأوبرا السلطانية مسقط", en: "Royal Opera House Muscat" },
      category: "heritage",
      categoryName: { ar: "تراث وقلاع", en: "Heritage & Forts" },
      governorate: { ar: "محافظة مسقط", en: "Muscat Governorate", key: "muscat" },
      lat: 23.6143,
      lng: 58.4687,
      temp: "26°C",
      tempDesc: { ar: "٢٦°م • أجواء ثقافية راقية", en: "26°C • Cultural Hub" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/03_Maskat_Operna_hi%C5%A1a_%286%29.jpg/960px-03_Maskat_Operna_hi%C5%A1a_%286%29.jpg",
      badge: { ar: "منارة الفنون والموسيقى", en: "Pinnacle of Performing Arts" },
      description: { ar: "أول دار أوبرا في الخليج العربي، تجمع الفخامة العمانية بأحدث تقنيات المسارح الصوتية في العالم.", en: "Premier venue for musical arts and culture blending Omani marble craftsmanship with acoustic genius." },
      highlights: [{ ar: "عمارة رخامية ملكية", en: "Royal Architecture" }, { ar: "عروض عالمية", en: "Global Shows" }]
    },
    {
      id: "map-al-alam",
      name: { ar: "قصر العلم وقلاع الجلالي والميراني", en: "Al Alam Palace & Twin Forts" },
      category: "heritage",
      categoryName: { ar: "تراث وقلاع", en: "Heritage & Forts" },
      governorate: { ar: "محافظة مسقط", en: "Muscat Governorate", key: "muscat" },
      lat: 23.6159,
      lng: 58.5947,
      temp: "26°C",
      tempDesc: { ar: "٢٦°م • شاطئ مسقط القديمة", en: "26°C • Historic Bay" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Palacio_de_Al_Alam%2C_Mascate%2C_Om%C3%A1n%2C_2024-08-14%2C_DD_33.jpg/960px-Palacio_de_Al_Alam%2C_Mascate%2C_Om%C3%A1n%2C_2024-08-14%2C_DD_33.jpg",
      badge: { ar: "قصر الضيافة السلطاني التاريخي", en: "Royal Ceremonial Palace" },
      description: { ar: "القصر الاحتفالي لجلالة السلطان بأعمدته الذهبية والزرقاء، تحرسه قلاع الجلالي والميراني البرتغالية.", en: "Sultan's ceremonial palace flanked by 16th-century clifftop fortresses Al-Jalali and Al-Mirani." },
      highlights: [{ ar: "أعمدة القصر الزرقاء والذهبية", en: "Iconic Facade" }, { ar: "قلعتي الجلالي والميراني", en: "Twin Citadels" }]
    },
    {
      id: "map-dayqah",
      name: { ar: "وادي ضيقة وسد الألفية", en: "Wadi Dayqah Dam & Lake" },
      category: "wadis",
      categoryName: { ar: "أودية وشلالات", en: "Wadis & Waterfalls" },
      governorate: { ar: "محافظة مسقط", en: "Muscat Governorate", key: "muscat" },
      lat: 23.0906,
      lng: 58.8519,
      temp: "25°C",
      tempDesc: { ar: "٢٥°م • مياه زرقاء هادئة", en: "25°C • Serene Reservoir" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Wadi_Dayqah_Dam_-_lake.jpg/960px-Wadi_Dayqah_Dam_-_lake.jpg",
      badge: { ar: "أضخم سد مائي في عُمان", en: "Oman's Largest Dam" },
      description: { ar: "بحيرة ضخمة عذبة تحتضنها الجبال الصخرية الشاهقة في قريات، مع حدائق ومنتزه عائلي متكامل.", en: "Massive freshwater reservoir embraced by towering canyon walls with landscaped lakeside parks." },
      highlights: [{ ar: "بحيرة جبلية واسعة", en: "Mountain Lake" }, { ar: "منتزه السد الترفيهي", en: "Lakeside Park" }]
    },
    {
      id: "map-bimmah",
      name: { ar: "حفرة إذابة بيما (هوية نجم)", en: "Bimmah Sinkhole (Hawiyat Najm)" },
      category: "wadis",
      categoryName: { ar: "أودية وشلالات", en: "Wadis & Waterfalls" },
      governorate: { ar: "محافظة مسقط", en: "Muscat Governorate", key: "muscat" },
      lat: 23.0361,
      lng: 59.0717,
      temp: "27°C",
      tempDesc: { ar: "٢٧°م • مياه فيروزية متلألئة", en: "27°C • Turquoise Water" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Hawiyat_Najm_Dabab_Sinkhole_1.JPG/960px-Hawiyat_Najm_Dabab_Sinkhole_1.JPG",
      badge: { ar: "أجمل بركة كلسية طبيعية بالعالم", en: "World-Famous Natural Pool" },
      description: { ar: "فوهة كلسية طبيعية مذهلة ممتلئة بمياه البحر الفيروزية الصافية، مثالية للسباحة والاستجمام.", en: "Dramatic limestone sinkhole filled with shimmering turquoise saltwater, perfect for swimming." },
      highlights: [{ ar: "سباحة في المياه الفيروزية", en: "Turquoise Swimming" }, { ar: "سلالم حجرية آمنة", en: "Stone Walkway" }]
    },
    {
      id: "map-majlis-al-jinn",
      name: { ar: "كهف مجلس الجن (هضبة سلمى)", en: "Majlis Al Jinn Cavern" },
      category: "caves",
      categoryName: { ar: "كهوف ومغامرات", en: "Caves & Wonders" },
      governorate: { ar: "محافظة مسقط", en: "Muscat Governorate", key: "muscat" },
      lat: 22.8833,
      lng: 59.1000,
      temp: "18°C",
      tempDesc: { ar: "١٨°م • برودة الأعماق السحيقة", en: "18°C • Subterranean Cool" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Majlis_al_Jinn_-_Climbers_peer_into_the_cave.jpg/960px-Majlis_al_Jinn_-_Climbers_peer_into_the_cave.jpg",
      badge: { ar: "ثاني أكبر حجرة كهف في العالم", en: "World's 2nd Largest Chamber" },
      description: { ar: "غرفة كهفية عملاقة تتسع لأهرامات الجيزة، تسقط خيوط الشمس عبر فتحات سقفها في مشهد أسطوري.", en: "Colossal underground cavern capable of containing Egyptian pyramids, with surreal sunbeams from above." },
      highlights: [{ ar: "أشعة شمس هابطة من السقف", en: "Celestial Sunbeams" }, { ar: "مغامرة هبوط بالحبال", en: "Base Jumping & Rappel" }]
    },
    {
      id: "map-nizwa",
      name: { ar: "قلعة نزوى وسوق نزوى التراثي", en: "Nizwa Fort & Traditional Souq" },
      category: "heritage",
      categoryName: { ar: "تراث وقلاع", en: "Heritage & Forts" },
      governorate: { ar: "محافظة الداخلية", en: "Ad Dakhiliyah", key: "dakhiliyah" },
      lat: 22.9333,
      lng: 57.5303,
      temp: "24°C",
      tempDesc: { ar: "٢٤°م • معتدل ودافئ", en: "24°C • Pleasant Inland Air" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Nizwa_Fort_Detail.JPG/960px-Nizwa_Fort_Detail.JPG",
      badge: { ar: "برج مدفعي أضخم في شبه الجزيرة", en: "Immense Circular Drum Tower" },
      description: { ar: "عاصمة عمان القديمة؛ برج أسطواني منيع يعود للقرن السابع عشر وسوق جمعة شهير لمزاد الماشية والفضة.", en: "Oman’s historic cultural capital, featuring a towering circular fortress and Friday livestock auctions." },
      highlights: [{ ar: "برج القلعة الدائري", en: "Drum Tower" }, { ar: "مزاد الماشية صباح الجمعة", en: "Friday Auction" }, { ar: "حلوى نزوى العمانية", en: "Omani Halwa" }]
    },
    {
      id: "map-bahla",
      name: { ar: "حصن بهلاء وسوق الفخار التراثي", en: "Bahla Fort (UNESCO) & Souq" },
      category: "heritage",
      categoryName: { ar: "تراث وقلاع", en: "Heritage & Forts" },
      governorate: { ar: "محافظة الداخلية", en: "Ad Dakhiliyah", key: "dakhiliyah" },
      lat: 22.9644,
      lng: 57.3003,
      temp: "25°C",
      tempDesc: { ar: "٢٥°م • مشمس ومعتدل", en: "25°C • Mild Oasis Air" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Bahla_Fort.jpg/960px-Bahla_Fort.jpg",
      badge: { ar: "تراث عالمي بسور بطول ١٢ كم", en: "UNESCO Fort with 12km Wall" },
      description: { ar: "حصن طيني ضخم شيده بنو نبهان، محاط بواحة نخيل وسور دفاعي تاريخي عظيم وورش الفخار القديمة.", en: "Titanic mudbrick citadel registered by UNESCO, enclosed by a 12km rampart and master pottery kilns." },
      highlights: [{ ar: "سور بهلاء الدفاعي", en: "12km Mud Wall" }, { ar: "صناعة الفخار التراثي", en: "Pottery Kilns" }]
    },
    {
      id: "map-jebel-akhdar",
      name: { ar: "الجبل الأخضر ومدرجات الورد", en: "Jebel Akhdar Terraces" },
      category: "mountains",
      categoryName: { ar: "قمم وجبال", en: "Peaks & Mountains" },
      governorate: { ar: "محافظة الداخلية", en: "Ad Dakhiliyah", key: "dakhiliyah" },
      lat: 23.0722,
      lng: 57.6653,
      temp: "17°C",
      tempDesc: { ar: "١٧°م • نسيم متوسطي عليل بارد", en: "17°C • Crisp Mediterranean Air" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Jebel_Akhdar_view.jpg/960px-Jebel_Akhdar_view.jpg",
      badge: { ar: "مدرجات الرمان وماء الورد", en: "Terraced Orchards & Rosewater" },
      description: { ar: "هضبة خضراء بارتفاع ٢٠٠٠م تشتهر بمدرجات الرمان والجوز وتقطير ماء الورد الجبلي العطري.", en: "Green plateau at 2,000m altitude famous for pomegranate orchards and cliffside rose distilleries." },
      highlights: [{ ar: "تقطير ماء الورد في إبريل", en: "Rosewater Harvest" }, { ar: "قرى جبلية معلقة", en: "Cliffside Villages" }, { ar: "طقس صيفي بارد", en: "Cool Summer Haven" }]
    },
    {
      id: "map-jebel-shams",
      name: { ar: "جبل شمس والشرفة الكبرى", en: "Jebel Shams & Grand Canyon" },
      category: "mountains",
      categoryName: { ar: "قمم وجبال", en: "Peaks & Mountains" },
      governorate: { ar: "محافظة الداخلية", en: "Ad Dakhiliyah", key: "dakhiliyah" },
      lat: 23.2372,
      lng: 57.2644,
      temp: "14°C",
      tempDesc: { ar: "١٤°م • برودة القمم العالية", en: "14°C • High Mountain Chill" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Jebel_Shams_Canyon_2.jpg/960px-Jebel_Shams_Canyon_2.jpg",
      badge: { ar: "أعلى قمة في عُمان (٣,٠٠٩ م)", en: "Oman's Highest Peak (3,009m)" },
      description: { ar: "جراند كانيون العرب بعمق يتجاوز ١٠٠٠ متر؛ مسار المشي المعلق على الشرفة وإطلالات تخطف الأنفاس.", en: "Arabia’s Grand Canyon with vertical drop exceeding 1,000 meters and the famous Balcony Walk trail." },
      highlights: [{ ar: "مسار شرفة جبل شمس", en: "Balcony Walk" }, { ar: "أعلى قمة في الخليج", en: "3,009m Summit" }, { ar: "تخييم فلكي للنجوم", en: "Stargazing" }]
    },
    {
      id: "map-al-hoota",
      name: { ar: "كهف الهوتة وقطار الأعماق", en: "Al Hoota Cave & Electric Train" },
      category: "caves",
      categoryName: { ar: "كهوف ومغامرات", en: "Caves & Wonders" },
      governorate: { ar: "محافظة الداخلية", en: "Ad Dakhiliyah", key: "dakhiliyah" },
      lat: 23.0822,
      lng: 57.3533,
      temp: "20°C",
      tempDesc: { ar: "٢٠°م • رطوبة وبرودة باطنية", en: "20°C • Subterranean Humidity" },
      image: "https://upload.wikimedia.org/wikipedia/commons/9/9d/Hoota-entrance.jpg",
      badge: { ar: "كهف جيولوجي يمتد ٥ كم", en: "2-Million-Year-Old Cave" },
      description: { ar: "أول كهف سياحي مجهّز في شبه الجزيرة؛ يضم قطاراً كهربائياً، صواعد وهوابط كلسية، وبحيرة أسماك عمياء.", en: "Spectacular show cave featuring an electric entrance train, subterranean lake, and rare blind fish." },
      highlights: [{ ar: "قطار كهربائي للأعماق", en: "Electric Train" }, { ar: "بحيرة الأسماك العمياء", en: "Blind Fish Lake" }]
    },
    {
      id: "map-misfat",
      name: { ar: "واحة مسفاة العبريين", en: "Misfat Al Abriyeen Oasis" },
      category: "agriculture",
      categoryName: { ar: "واحات ومزارع", en: "Oases & Orchards" },
      governorate: { ar: "محافظة الداخلية", en: "Ad Dakhiliyah", key: "dakhiliyah" },
      lat: 23.1361,
      lng: 56.9286,
      temp: "22°C",
      tempDesc: { ar: "٢٢°م • ظلال النخيل والفلج", en: "22°C • Shaded Falaj Breeze" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Misfah_%2814%29.JPG/960px-Misfah_%2814%29.JPG",
      badge: { ar: "أجمل القرى السياحية العالمية (UNWTO)", en: "UNWTO Best Tourism Village" },
      description: { ar: "قرية جبلية مبنية من الطين والصخور تتوسد واحة نخيل مدرجة يرويها فلج تاريخي دائم الجريان.", en: "Enchanting clay-and-stone village nestled in mountain terraces fed by ancestral falaj waterways." },
      highlights: [{ ar: "بيوت طينية تراثية", en: "Heritage Mud Homes" }, { ar: "ممرات الفلج البارد", en: "Falaj Channels" }]
    },
    {
      id: "map-wadi-shab",
      name: { ar: "وادي شاب والكهف السري", en: "Wadi Shab & Hidden Cave" },
      category: "wadis",
      categoryName: { ar: "أودية وشلالات", en: "Wadis & Waterfalls" },
      governorate: { ar: "محافظة الشرقية", en: "Sharqiyah Governorate", key: "sharqiyah" },
      lat: 22.8394,
      lng: 59.2458,
      temp: "25°C",
      tempDesc: { ar: "٢٥°م • مياه فيروزية عذبة", en: "25°C • Turquoise Pools" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Wadi_Shab_1.jpg/960px-Wadi_Shab_1.jpg",
      badge: { ar: "سباحة في الكهف والشلال الداخلي", en: "Submerged Cave Waterfall" },
      description: { ar: "مضيق مائي ساحر يتطلب عبور قارب ومسار مشي بين النخيل ينتهي بالسباحة نحو شلال باهر داخل صدع صخري.", en: "Majestic gorge where short boat ride and hike lead to swim-through rock crevice hiding a cave waterfall." },
      highlights: [{ ar: "السباحة للكهف المخفي", en: "Hidden Cave Swim" }, { ar: "برك فيروزية نقية", en: "Crystal Pools" }]
    },
    {
      id: "map-wadi-tiwi",
      name: { ar: "وادي طيوي (وادي القرى التسع)", en: "Wadi Tiwi 9-Village Gorge" },
      category: "wadis",
      categoryName: { ar: "أودية وشلالات", en: "Wadis & Waterfalls" },
      governorate: { ar: "محافظة الشرقية", en: "Sharqiyah Governorate", key: "sharqiyah" },
      lat: 22.8252,
      lng: 59.2611,
      temp: "24°C",
      tempDesc: { ar: "٢٤°م • مياه وظلال وارفة", en: "24°C • Lush Emerald Gorge" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Wadi_Tiwi_007.jpg/960px-Wadi_Tiwi_007.jpg",
      badge: { ar: "أعمق الأودية الجبلية الخضراء", en: "Lush Deep Mountain Valley" },
      description: { ar: "وادٍ غناء يضم بساتين الموز والمانجو وقرى معلقة مثل ميبام ببركها وشلالاتها الصافية.", en: "Verdant canyon with cascading falls, banana orchards, and the cliffside hamlet of Mibam." },
      highlights: [{ ar: "شلالات قرية ميبام", en: "Mibam Waterfall" }, { ar: "بساتين الموز والليمون", en: "Tropical Groves" }]
    },
    {
      id: "map-bani-khalid",
      name: { ar: "وادي بني خالد والبرك الصافية", en: "Wadi Bani Khalid Oasis" },
      category: "wadis",
      categoryName: { ar: "أودية وشلالات", en: "Wadis & Waterfalls" },
      governorate: { ar: "محافظة الشرقية", en: "Sharqiyah Governorate", key: "sharqiyah" },
      lat: 22.5833,
      lng: 59.0833,
      temp: "24°C",
      tempDesc: { ar: "٢٤°م • برك مائية دائمة", en: "24°C • Perennial Spring" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Wadi_Bani_Khalid%2C_Om%C3%A1n%2C_2024-08-17%2C_DD_36-42_PAN.jpg/960px-Wadi_Bani_Khalid%2C_Om%C3%A1n%2C_2024-08-17%2C_DD_36-42_PAN.jpg",
      badge: { ar: "واحة مائية دائمة لا تنضب", en: "Year-Round Desert Haven" },
      description: { ar: "واحة استثنائية دائمة الجريان تحتضن بركاً فيروزية واسعة وكهف مقل الاستكشافي بين جروف صخرية بيضاء.", en: "Perennial oasis featuring immense turquoise spring pools, date palms, and the hidden Muqal Cave." },
      highlights: [{ ar: "برك سباحة واسعة", en: "Natural Pools" }, { ar: "كهف مقل الاستكشافي", en: "Muqal Cave" }]
    },
    {
      id: "map-wahiba-sands",
      name: { ar: "رمال وهيبة وكثبان بدية", en: "Wahiba Sands & Bidiya Dunes" },
      category: "desert",
      categoryName: { ar: "صحراء وفلك", en: "Desert & Stars" },
      governorate: { ar: "محافظة الشرقية", en: "Sharqiyah Governorate", key: "sharqiyah" },
      lat: 22.4286,
      lng: 58.8167,
      temp: "21°C",
      tempDesc: { ar: "٢١°م • ليل نقي ونجوم ساطعة", en: "21°C • Starlit Desert Night" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Camels_in_Wahiba_Sands_03.jpg/960px-Camels_in_Wahiba_Sands_03.jpg",
      badge: { ar: "أمواج الرمال الذهبية والتخييم", en: "Golden Sand Dunes & Glamping" },
      description: { ar: "كثبان رملية متموجة بارتفاع يتجاوز ١٠٠ متر، مخيمات بدوية فاخرة، وتجارب رصد النجوم الصافية.", en: "Ocean of rolling amber dunes over 100m high, luxury desert camps, and stargazing." },
      highlights: [{ ar: "مخيمات بدوية فاخرة", en: "Luxury Glamping" }, { ar: "تحدي صعود الكثبان", en: "Dune Bashing" }, { ar: "سماء فلكية نقية", en: "Zero Light Pollution" }]
    },
    {
      id: "map-ras-al-jinz",
      name: { ar: "محمية السلاحف برأس الجنز", en: "Ras Al Jinz Turtle Reserve" },
      category: "coast",
      categoryName: { ar: "شواطئ وبحار", en: "Coasts & Seas" },
      governorate: { ar: "محافظة الشرقية", en: "Sharqiyah Governorate", key: "sharqiyah" },
      lat: 22.4278,
      lng: 59.8333,
      temp: "23°C",
      tempDesc: { ar: "٢٣°م • نسيم المحيط البارد", en: "23°C • Ocean Breeze" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Green_trurtle_at_ras_al_jinz_oman.JPG/960px-Green_trurtle_at_ras_al_jinz_oman.JPG",
      badge: { ar: "أندر مواقع تعشيش السلاحف الخضراء", en: "Endangered Green Turtle Sanctuary" },
      description: { ar: "أقصى نقطة شرقية في شبه الجزيرة؛ محمية عالمية لمراقبة السلاحف الخضراء وهي تضع بيوضها ليلاً.", en: "Easternmost point of Arabia where endangered green turtles nest under starry skies." },
      highlights: [{ ar: "جولات ليلية وفجرية", en: "Night Turtle Tours" }, { ar: "مركز أبحاث السلاحف", en: "Turtle Visitor Center" }]
    },
    {
      id: "map-sur",
      name: { ar: "مدينة صور ومصنع السفن الشراعية", en: "Sur Historic Port & Dhow Yard" },
      category: "heritage",
      categoryName: { ar: "تراث وقلاع", en: "Heritage & Forts" },
      governorate: { ar: "محافظة الشرقية", en: "Sharqiyah Governorate", key: "sharqiyah" },
      lat: 22.5667,
      lng: 59.5289,
      temp: "25°C",
      tempDesc: { ar: "٢٥°م • نسيم ساحلي بحري", en: "25°C • Sea Harbor Breeze" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Oman%2C_Sur%2C_Dhow_shipyard.jpg/960px-Oman%2C_Sur%2C_Dhow_shipyard.jpg",
      badge: { ar: "مهد صناعة السفن الخشبية (الغنجة)", en: "Historic Dhow Shipyard" },
      description: { ar: "مدينة الملاحة البحرية العريقة؛ تحتضن ورش صناعة السفن الخشبية يدوياً بدون مسامير ومنارة العيجة التاريخية.", en: "Legendary maritime capital featuring hand-built wooden dhow shipyards and Al-Ayjah lighthouse." },
      highlights: [{ ar: "ورش صناعة السفن الخشبية", en: "Handcrafted Dhows" }, { ar: "منارة العيجة وجسر العيجة", en: "Al-Ayjah Lighthouse" }]
    },
    {
      id: "map-khasab",
      name: { ar: "مضايق مسندم وخصب (نرويج الشرق)", en: "Musandam Fjords & Khasab" },
      category: "coast",
      categoryName: { ar: "شواطئ وبحار", en: "Coasts & Seas" },
      governorate: { ar: "محافظة مسندم", en: "Musandam Governorate", key: "musandam" },
      lat: 26.1797,
      lng: 56.2483,
      temp: "25°C",
      tempDesc: { ar: "٢٥°م • مياه فيروزية هادئة", en: "25°C • Calm Marine Climate" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Dhow_trip_in_the_fjords_of_Musandam%2C_Oman_%2836208102524%29.jpg/960px-Dhow_trip_in_the_fjords_of_Musandam%2C_Oman_%2836208102524%29.jpg",
      badge: { ar: "نرويج الشرق الأوسط ودلافين الخليج", en: "Fjords of Arabia & Dolphins" },
      description: { ar: "مضايق بحرية مهيبة تخترق الجبال الشاهقة، رحلات سفن الداو التقليدية، والسباحة مع الدلافين الحرة.", en: "Breathtaking coastal fjords rising sheer from turquoise sea, dhow cruises, and playful wild dolphins." },
      highlights: [{ ar: "رحلات الداو البحرية", en: "Dhow Fjord Cruise" }, { ar: "مشاهدة الدلافين والسباحة", en: "Dolphin Watching" }, { ar: "جزيرة التلغراف", en: "Telegraph Island" }]
    },
    {
      id: "map-khor-najd",
      name: { ar: "خور نجد وشواطئ مسندم الجبلية", en: "Khor Najd Scenic Fjord" },
      category: "coast",
      categoryName: { ar: "شواطئ وبحار", en: "Coasts & Seas" },
      governorate: { ar: "محافظة مسندم", en: "Musandam Governorate", key: "musandam" },
      lat: 26.1089,
      lng: 56.3242,
      temp: "24°C",
      tempDesc: { ar: "٢٤°م • مشمس ومعتدل", en: "24°C • Coastal Splendor" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Musandam_fjord_view.JPG/960px-Musandam_fjord_view.JPG",
      badge: { ar: "إطلالة بانورامية بين الجبل والبحر", en: "Mountain-Meets-Sea Panorama" },
      description: { ar: "الخور الوحيد في مسندم الذي يمكن الوصول إليه بالسيارة، إطلالة شاهقة تجمع قمم الجبال بمياه الخليج.", en: "Spectacular fjord accessible by mountain pass, where sheer cliffs plunge into crystal blue waters." },
      highlights: [{ ar: "إطلالة بانورامية خيالية", en: "Panoramic Overlook" }, { ar: "تخييم شاطئي بحري", en: "Beach Camping" }]
    },
    {
      id: "map-wadi-hawqayn",
      name: { ar: "وادي الحوقين والشلالات الدائمة", en: "Wadi Al Hawqayn Waterfalls" },
      category: "wadis",
      categoryName: { ar: "أودية وشلالات", en: "Wadis & Waterfalls" },
      governorate: { ar: "محافظة الباطنة", en: "Al Batinah Governorate", key: "batinah" },
      lat: 23.5417,
      lng: 57.3417,
      temp: "25°C",
      tempDesc: { ar: "٢٥°م • شلالات متدفقة", en: "25°C • Cascades & Breeze" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/%D8%B4%D9%84%D8%A7_%D8%A7%D9%84%D8%AD%D9%88%D9%82%D9%8A%D9%86.jpg/960px-%D8%B4%D9%84%D8%A7_%D8%A7%D9%84%D8%AD%D9%88%D9%82%D9%8A%D9%86.jpg",
      badge: { ar: "شلالات دائمة وعيون كبريتية", en: "Perennial Waterfalls" },
      description: { ar: "تدفق مياه مستمر طوال فصول السنة وتكوينات كلسية تشكل شلالات متدرجة وبحيرات سباحة واسعة.", en: "Cascades that surge year-round, sculpting smooth travertine terraces and refreshing plunge pools." },
      highlights: [{ ar: "شلالات طبيعية دائمة", en: "Flowing Falls" }, { ar: "جلسات تخييم مظللة", en: "Picnic Spots" }]
    },
    {
      id: "map-nakhal",
      name: { ar: "قلعة نخل وعين الثوارة", en: "Nakhal Fort & Ain Al Thowarah" },
      category: "heritage",
      categoryName: { ar: "تراث وقلاع", en: "Heritage & Forts" },
      governorate: { ar: "محافظة الباطنة", en: "Al Batinah Governorate", key: "batinah" },
      lat: 23.3953,
      lng: 57.8286,
      temp: "26°C",
      tempDesc: { ar: "٢٦°م • ينبوع حار دافئ", en: "26°C • Warm Mineral Springs" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Nakhal_Fort_%282%29.jpg/960px-Nakhal_Fort_%282%29.jpg",
      badge: { ar: "قلعة على نتوء صخري وينبوع دافئ", en: "Citadel on Rock & Hot Springs" },
      description: { ar: "قلعة تاريخية معلقة على صخرة شاهقة عند سفوح جبال الحجر، وقربها عين الثوارة الحارة المعدنية.", en: "Historic stronghold perched atop rocky crag, adjacent to natural warm mineral springs." },
      highlights: [{ ar: "عمارة القلعة الدفاعية", en: "Defensive Fortress" }, { ar: "مياه ينبوع الثوارة الدافئة", en: "Mineral Hot Spring" }]
    },
    {
      id: "map-snake-gorge",
      name: { ar: "وادي بني عوف ومضيق الثعابين", en: "Wadi Bani Awf & Snake Gorge" },
      category: "wadis",
      categoryName: { ar: "أودية وشلالات", en: "Wadis & Waterfalls" },
      governorate: { ar: "محافظة الباطنة", en: "Al Batinah Governorate", key: "batinah" },
      lat: 23.2197,
      lng: 57.4817,
      temp: "19°C",
      tempDesc: { ar: "١٩°م • برودة الجروف الصخرية", en: "19°C • Cool Deep Canyon" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Snake_Gorge_2.jpg/960px-Snake_Gorge_2.jpg",
      badge: { ar: "قمة الإثارة وسياحة المغامرات", en: "Ultimate Canyoning Adventure" },
      description: { ar: "صدع جبلي ضيق بين جدران عمودية تتجاوز ١٠٠ متر، يتطلب النزول بالحبال والقفز في برك المياه الجبلية.", en: "Arabia’s premier canyoning slot canyon requiring abseiling, natural slides, and plunge-pool jumps." },
      highlights: [{ ar: "نزول بالحبال وقوارب", en: "Abseiling & Rappel" }, { ar: "تزحلق وقفز في البرك", en: "Natural Slides" }]
    },
    {
      id: "map-bilad-sayt",
      name: { ar: "قرية بلد سيت الجبلية المعلقة", en: "Bilad Sayt Mountain Hamlet" },
      category: "agriculture",
      categoryName: { ar: "واحات ومزارع", en: "Oases & Orchards" },
      governorate: { ar: "محافظة الداخلية", en: "Ad Dakhiliyah", key: "dakhiliyah" },
      lat: 23.1892,
      lng: 57.3872,
      temp: "21°C",
      tempDesc: { ar: "٢١°م • هواء جبلي منعش", en: "21°C • Mountain Oasis" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Bilad_Sayt_4.jpg/960px-Bilad_Sayt_4.jpg",
      badge: { ar: "جوهرة جبال الحجر الخضراء", en: "Jewel of Al Hajar Mountains" },
      description: { ar: "قرية حجرية فاتنة كأنها لوحة فنية؛ مدرجات زراعية خضراء تحيط ببيوت طينية تحت ظلال الجدران الصخرية العملاقة.", en: "Postcard-perfect mountain hamlet with terraced emerald fields set against titanic canyon walls." },
      highlights: [{ ar: "مدرجات النخيل والقمح", en: "Terraced Fields" }, { ar: "عمارة جبلية ساحرة", en: "Traditional Stone Homes" }]
    },
    {
      id: "map-ibri",
      name: { ar: "سوق عبري التاريخي وحصن عبري", en: "Ibri Souq & Historic Castle" },
      category: "souqs",
      categoryName: { ar: "أسواق وتراث", en: "Souqs & Markets" },
      governorate: { ar: "محافظة الظاهرة", en: "Al Dhahirah Governorate", key: "dhahirah" },
      lat: 23.2269,
      lng: 56.5161,
      temp: "27°C",
      tempDesc: { ar: "٢٧°م • مشمس ودافئ", en: "27°C • Warm Inland Sun" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Ibri%2C_Oman_%282013%29.jpg/960px-Ibri%2C_Oman_%282013%29.jpg",
      badge: { ar: "ملتقى القوافل التاريخية بالظاهرة", en: "Ancient Caravan Crossroads" },
      description: { ar: "أحد أقدم المراكز التجارية في غرب عُمان، يشتهر ببيع الأسلحة التقليدية، الخناجر، وسوق الذهب والفضة.", en: "Historic trade crossroad famed for antique weaponry, gold crafting, and traditional livestock auctions." },
      highlights: [{ ar: "حصن عبري الأثري", en: "Ibri Castle" }, { ar: "صاغة الفضة والذهب", en: "Silversmiths" }]
    },
    /* ------------------------------------------------------------------------
       محافظة الوسطى (Al Wusta Governorate) — 6 معالم استثنائية
       ------------------------------------------------------------------------ */
    {
      id: "map-duqm-rock-garden",
      name: { ar: "حديقة الصخور الجيولوجية بالدقم", en: "Duqm Rock Garden" },
      category: "caves",
      categoryName: { ar: "كهوف ومغامرات", en: "Caves & Wonders" },
      governorate: { ar: "محافظة الوسطى", en: "Al Wusta Governorate", key: "wusta" },
      lat: 19.6228,
      lng: 57.6489,
      temp: "27°C",
      tempDesc: { ar: "٢٧°م • نسيم بحر العرب", en: "27°C • Arabian Sea Breeze" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Rock_Garden_in_Duqm.jpg/960px-Rock_Garden_in_Duqm.jpg",
      badge: { ar: "متحف طبيعي عمره ٤٦ مليون عام", en: "46-Million-Year-Old Geological Park" },
      description: { ar: "إحدى أندر الحدائق الجيولوجية في العالم؛ تشكيلات صخرية كلسية ورملية نحتتها الرياح والمياه عبر ملايين السنين بأشكال فنية مذهلة.", en: "One of the world's rarest geological parks featuring surreal wind-sculpted limestone formations over 46 million years old." },
      highlights: [{ ar: "تشكيلات صخرية نادرة", en: "Sculpted Rocks" }, { ar: "تصوير فلكي وغروب ساحر", en: "Sunset Photography" }]
    },
    {
      id: "map-bar-al-hikman",
      name: { ar: "بر الحكمان (مالديف عُمان ومحمية الطيور)", en: "Bar Al Hikman (Maldives of Oman)" },
      category: "coast",
      categoryName: { ar: "شواطئ وبحار", en: "Coasts & Seas" },
      governorate: { ar: "محافظة الوسطى", en: "Al Wusta Governorate", key: "wusta" },
      lat: 20.4333,
      lng: 58.4167,
      temp: "26°C",
      tempDesc: { ar: "٢٦°م • مياه فيروزية ضحلة وهادئة", en: "26°C • Shallow Turquoise Waters" },
      image: "https://upload.wikimedia.org/wikipedia/commons/d/da/Khor_Rori_flamingos.jpg",
      badge: { ar: "شواطئ بيضاء صافية وملاذ الفلامنجو", en: "White Sandbars & Flamingo Sanctuary" },
      description: { ar: "شبه جزيرة بكر تحيط بها مياه فيروزية كالمالديف ورمال بيضاء ناعمة، وتعد أهم محطة عالمية لمئات الآلاف من الطيور المهاجرة والفلامنجو.", en: "Pristine peninsula ringed by Maldives-like turquoise shallows and white sandbars, hosting hundreds of thousands of flamingos and migratory birds." },
      highlights: [{ ar: "تخييم شاطئي فاخر", en: "Beachfront Camping" }, { ar: "مراقبة طيور الفلامنجو", en: "Flamingo Spotting" }, { ar: "ركوب الأمواج الشراعي", en: "Kitesurfing" }]
    },
    {
      id: "map-al-kahluf",
      name: { ar: "رمال الخلوف البيضاء (الكثبان السكرية)", en: "Al Khaluf Sugar Dunes" },
      category: "desert",
      categoryName: { ar: "صحراء وفلك", en: "Desert & Stars" },
      governorate: { ar: "محافظة الوسطى", en: "Al Wusta Governorate", key: "wusta" },
      lat: 20.4667,
      lng: 58.0667,
      temp: "26°C",
      tempDesc: { ar: "٢٦°م • هواء بحري صحراوي نقي", en: "26°C • Coastal Desert Breeze" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Al_Wusta_Governorate%2C_Oman_-_panoramio_%281%29.jpg/960px-Al_Wusta_Governorate%2C_Oman_-_panoramio_%281%29.jpg",
      badge: { ar: "تلاقي الكثبان الثلجية ببحر العرب", en: "Pure White Dunes Meeting the Sea" },
      description: { ar: "كثبان رملية بيضاء ناصعة كالسكر تعانق أمواج بحر العرب الفيروزية مباشرة؛ من أجمل وجهات التخييم البري والقيادة في الرمال بالسلطنة.", en: "Dazzling snow-white sand dunes cascading straight into the turquoise Arabian Sea—an iconic off-road and stargazing sanctuary." },
      highlights: [{ ar: "كثبان رملية بيضاء ناصعة", en: "White Sugar Dunes" }, { ar: "مغامرة دفع رباعي", en: "4x4 Dune Driving" }]
    },
    {
      id: "map-ras-madrakah",
      name: { ar: "رأس مدركة والبحيرة الوردية (الدقم)", en: "Ras Madrakah & Pink Lagoon" },
      category: "coast",
      categoryName: { ar: "شواطئ وبحار", en: "Coasts & Seas" },
      governorate: { ar: "محافظة الوسطى", en: "Al Wusta Governorate", key: "wusta" },
      lat: 19.0000,
      lng: 57.8333,
      temp: "25°C",
      tempDesc: { ar: "٢٥°م • طقس ساحلي لطيف طوال العام", en: "25°C • Mild Year-Round Coast" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Dunst_Oman_scan0245_-_Madrakah.jpg/960px-Dunst_Oman_scan0245_-_Madrakah.jpg",
      badge: { ar: "بحيرات وردية وجروف بركانية ساحلية", en: "Pink Lagoons & Volcanic Cliffs" },
      description: { ar: "شواطئ بكر خلابة وجروف صخرية سوداء تتخللها بحيرات وردية طبيعية ساحرة في ولاية الدقم، ومقصد مميز لهواة الصيد والتخييم الهادئ.", en: "Dramatic dark headlands, untouched beaches, and surreal natural pink saltwater lagoons near Duqm." },
      highlights: [{ ar: "البحيرات الوردية الطبيعية", en: "Natural Pink Lagoons" }, { ar: "صيد بحري وتخييم هادئ", en: "Fishing & Quiet Camping" }]
    },
    {
      id: "map-oryx-sanctuary",
      name: { ar: "محمية الكائنات الحية والفطرية (المها العربي)", en: "Al Wusta Wildlife Reserve (Arabian Oryx)" },
      category: "desert",
      categoryName: { ar: "صحراء وفلك", en: "Desert & Stars" },
      governorate: { ar: "محافظة الوسطى", en: "Al Wusta Governorate", key: "wusta" },
      lat: 19.9500,
      lng: 56.1833,
      temp: "28°C",
      tempDesc: { ar: "٢٨°م • صحراء جدة الحراسيس المفتوحة", en: "28°C • Open Desert Plains" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Arabian_Oryx_Sanctuary.jpg/960px-Arabian_Oryx_Sanctuary.jpg",
      badge: { ar: "موطن المها العربي والغزال العُماني النادر", en: "Sanctuary of the Arabian Oryx" },
      description: { ar: "محمية طبيعية شاسعة في هضبة جدة الحراسيس بولاية هيماء، تحتضن قطعان المها العربي النادر والغزال العربي والوعل النوبي في بيئتها الفطرية.", en: "Vast desert reserve on the Jiddat Al Harasis plateau protecting herds of the legendary Arabian Oryx and gazelles." },
      highlights: [{ ar: "مشاهدة المها العربي", en: "Arabian Oryx Herds" }, { ar: "الحياة الفطرية البكر", en: "Desert Wildlife" }]
    },
    {
      id: "map-mahout-mangroves",
      name: { ar: "جزيرة محوت وأشجار القرم العتيقة", en: "Mahout Island & Ancient Mangroves" },
      category: "coast",
      categoryName: { ar: "شواطئ وبحار", en: "Coasts & Seas" },
      governorate: { ar: "محافظة الوسطى", en: "Al Wusta Governorate", key: "wusta" },
      lat: 20.5764,
      lng: 58.1742,
      temp: "27°C",
      tempDesc: { ar: "٢٧°م • أخوار بحرية وغابات قرم", en: "27°C • Coastal Mangroves" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Al-Qurm_Wetlands.jpg/960px-Al-Qurm_Wetlands.jpg",
      badge: { ar: "ميناء بحري تاريخي وغابات قرم طبيعية", en: "Historic Port & Mangrove Coves" },
      description: { ar: "جزيرة عريقة اشتهرت بصناعة السفن وتجارة البحار قديماً، تحفّها غابات أشجار القرم الخضراء ومصائد الروبيان والأسماك الطازجة.", en: "Historic maritime island surrounded by lush mangrove channels, traditional wooden boats, and rich marine biodiversity." },
      highlights: [{ ar: "غابات أشجار القرم", en: "Mangrove Channels" }, { ar: "تراث بحري أصيل", en: "Maritime Heritage" }]
    },
    /* ------------------------------------------------------------------------
       محافظة البريمي (Al Buraimi Governorate) — 3 معالم بارزة
       ------------------------------------------------------------------------ */
    {
      id: "map-al-khandaq",
      name: { ar: "حصن الخندق وواحة البريمي التاريخية", en: "Al Khandaq Fort & Buraimi Oasis" },
      category: "heritage",
      categoryName: { ar: "تراث وقلاع", en: "Heritage & Forts" },
      governorate: { ar: "محافظة البريمي", en: "Al Buraimi Governorate", key: "buraimi" },
      lat: 24.2508,
      lng: 55.7889,
      temp: "26°C",
      tempDesc: { ar: "٢٦°م • مشمس ودافئ", en: "26°C • Warm Oasis Breeze" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Buraimi_banner.png/960px-Buraimi_banner.png",
      badge: { ar: "أيقونة محافظة البريمي الدفاعية", en: "Iconic Moat Fortress of Buraimi" },
      description: { ar: "حصن تاريخي مهيب محاط بخندق دفاعي وأربعة أبراج شامخة في قلب واحة البريمي الخضراء، ويمثل أحد أبرز الشواهد المعمارية بشمال السلطنة.", en: "Historic square fortress ringed by a defensive moat and four corner towers amidst the date palm oases of Al Buraimi." },
      highlights: [{ ar: "الخندق الدفاعي والأبراج", en: "Historic Moat & Towers" }, { ar: "واحة النخيل والأفلاج", en: "Palm Oasis & Falaj" }]
    },
    {
      id: "map-al-hilla-fort",
      name: { ar: "حصن الحلة وسوق البريمي التراثي", en: "Al Hilla Fort & Buraimi Souq" },
      category: "souqs",
      categoryName: { ar: "أسواق وتراث", en: "Souqs & Markets" },
      governorate: { ar: "محافظة البريمي", en: "Al Buraimi Governorate", key: "buraimi" },
      lat: 24.2450,
      lng: 55.7950,
      temp: "26°C",
      tempDesc: { ar: "٢٦°م • أجواء سوق تقليدي نابض", en: "26°C • Vibrant Traditional Bazaar" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/%D8%B5%D8%B9%D8%B1%D8%A7%D8%A1_%D8%A7%D9%84%D9%82%D8%AF%D9%8A%D9%85%D8%A9.jpg/960px-%D8%B5%D8%B9%D8%B1%D8%A7%D8%A1_%D8%A7%D9%84%D9%82%D8%AF%D9%8A%D9%85%D8%A9.jpg",
      badge: { ar: "عمارة طينية عريقة وحرف يدوية", en: "Adobe Fort & Craft Market" },
      description: { ar: "قلعة طينية بديعة الزخارف تجاور سوق البريمي العريق حيث التمور الفاخرة، الحلوى العُمانية، والعطور الشرقية.", en: "Finely restored mudbrick citadel beside the lively Buraimi souq famed for dates, halwa, and traditional Omani crafts." },
      highlights: [{ ar: "نقوش معمارية أصيلة", en: "Carved Plasterwork" }, { ar: "سوق التمور والحلوى", en: "Dates & Halwa Souq" }]
    },
    {
      id: "map-wadi-sharm",
      name: { ar: "وادي شرم وجبال محضة الخلابة", en: "Wadi Sharm & Mahdah Mountains" },
      category: "wadis",
      categoryName: { ar: "أودية وشلالات", en: "Wadis & Waterfalls" },
      governorate: { ar: "محافظة البريمي", en: "Al Buraimi Governorate", key: "buraimi" },
      lat: 24.4167,
      lng: 55.9833,
      temp: "23°C",
      tempDesc: { ar: "٢٣°م • نسيم جبال محضة العليل", en: "23°C • Cool Mountain Air" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Wadi_Sharm_Dam.jpg/960px-Wadi_Sharm_Dam.jpg",
      badge: { ar: "برك مائية نقية وجبال محضة الساحرة", en: "Freshwater Pools & Scenic Peaks" },
      description: { ar: "وجهة طبيعية هادئة في ولاية محضة تجمع بين الجداول المائية الصافية والأشجار الظليلة والتشكيلات الجبلية الرائعة للتخييم والنزهات.", en: "Tranquil mountain valley in Wilayat Mahdah offering crystal streams, shaded groves, and dramatic rocky backdrops." },
      highlights: [{ ar: "جداول وبرك مائية", en: "Crystal Streams" }, { ar: "نزهات وتخييم جبلي", en: "Mountain Picnics" }]
    },
    /* ------------------------------------------------------------------------
       معالم إضافية كبرى في ظفار، مسقط، الداخلية، الشرقية، الباطنة، الظاهرة، ومسندم
       ------------------------------------------------------------------------ */
    {
      id: "map-khor-rori",
      name: { ar: "مدينة سمهرم الأثرية وخور روري", en: "Sumhuram City & Khor Rori (UNESCO)" },
      category: "heritage",
      categoryName: { ar: "تراث وقلاع", en: "Heritage & Forts" },
      governorate: { ar: "محافظة ظفار", en: "Dhofar Governorate", key: "dhofar" },
      lat: 17.0394,
      lng: 54.4342,
      temp: "25°C",
      tempDesc: { ar: "٢٥°م • نسيم بحري على الخور", en: "25°C • Lagoon Breeze" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/The_Sumhuram_Archaeological_Gallery_at_Khor_Rori%2C_Oman.jpg/960px-The_Sumhuram_Archaeological_Gallery_at_Khor_Rori%2C_Oman.jpg",
      badge: { ar: "ميناء اللبان القديم (اليونسكو)", en: "Ancient Frankincense Port (UNESCO)" },
      description: { ar: "أطلال مدينة سمهرم التي شُيّدت قبل أكثر من ٢٠٠٠ عام فوق تلة مطلة على خور روري الساحر، وكانت بوابة تصدير اللبان إلى العالم القديم.", en: "2,000-year-old fortified port overlooking the emerald Khor Rori lagoon, once the beating heart of ancient frankincense trade." },
      highlights: [{ ar: "آثار سمهرم الملكية", en: "Ancient Citadel Ruins" }, { ar: "إطلالة خور روري", en: "Khor Rori Lagoon" }]
    },
    {
      id: "map-fazayah",
      name: { ar: "شاطئ الفزايح المخفي (صلالة)", en: "Al Fazayah Hidden Beach" },
      category: "coast",
      categoryName: { ar: "شواطئ وبحار", en: "Coasts & Seas" },
      governorate: { ar: "محافظة ظفار", en: "Dhofar Governorate", key: "dhofar" },
      lat: 16.8422,
      lng: 53.7197,
      temp: "25°C",
      tempDesc: { ar: "٢٥°م • مياه زمردية هادئة", en: "25°C • Serene Emerald Waters" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Coastal_views%2C_Salalah%2C_Dhofar%2C_Sultanate_of_Oman.jpg/960px-Coastal_views%2C_Salalah%2C_Dhofar%2C_Sultanate_of_Oman.jpg",
      badge: { ar: "أجمل الشواطئ السرية في بحر العرب", en: "Arabian Sea's Hidden Gem Beach" },
      description: { ar: "خلجان متتابعة برمال ذهبية ناعمة تحيط بها جبال ظفار الشاهقة وأشجار اللبان البري، وتمنح الزائر عزلة وهدوءاً لا مثيل لهما.", en: "Secluded coves of golden sand cradled by dramatic coastal cliffs and emerald waves west of Mughsail." },
      highlights: [{ ar: "خلجان بكر هادئة", en: "Secluded Coves" }, { ar: "تخييم ومشاهدة الإبل", en: "Coastal Wildlife" }]
    },
    {
      id: "map-ain-razat",
      name: { ar: "عين رزات وحدائقها الطبيعية", en: "Ain Razat Natural Springs" },
      category: "wadis",
      categoryName: { ar: "أودية وشلالات", en: "Wadis & Waterfalls" },
      governorate: { ar: "محافظة ظفار", en: "Dhofar Governorate", key: "dhofar" },
      lat: 17.1319,
      lng: 54.2367,
      temp: "23°C",
      tempDesc: { ar: "٢٣°م • ظلال خضراء ومياه عذبة", en: "23°C • Shaded Spring Gardens" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/OM-salalah-ain-razat-02.jpg/960px-OM-salalah-ain-razat-02.jpg",
      badge: { ar: "أشهر عيون ظفار الجارية طوال العام", en: "Perennial Mountain Spring & Park" },
      description: { ar: "نبع مائي عذب يتدفق من سفوح الجبال وسط حدائق غنّاء وكهف مطلّ على الوادي، مع قوارب صغيرة وتجمعات طبيعية خلابة.", en: "Lush perennial spring flowing from limestone cliffs into manicured botanical gardens and tranquil reflective pools." },
      highlights: [{ ar: "ينابيع عذبة دائمة", en: "Perennial Springs" }, { ar: "كهف وحدائق غناء", en: "Hillside Cave & Gardens" }]
    },
    {
      id: "map-shisr-ubar",
      name: { ar: "مدينة أوبار المفقودة (وبار - شصر)", en: "Lost City of Ubar (Shisr — UNESCO)" },
      category: "desert",
      categoryName: { ar: "صحراء وفلك", en: "Desert & Stars" },
      governorate: { ar: "محافظة ظفار", en: "Dhofar Governorate", key: "dhofar" },
      lat: 18.2553,
      lng: 53.6486,
      temp: "29°C",
      tempDesc: { ar: "٢٩°م • بوابة الربع الخالي الساحرة", en: "29°C • Empty Quarter Gateway" },
      image: "https://upload.wikimedia.org/wikipedia/commons/6/67/Shisr_Oman.JPG",
      badge: { ar: "أتلانتس الرمال على تخوم الربع الخالي", en: "Atlantis of the Sands" },
      description: { ar: "موقع أثري أسطوري مدرج باليونسكو على أطراف صحراء الربع الخالي، كان محطة رئيسية لقوافل اللبان العابرة للصحراء الكبرى.", en: "Legendary UNESCO archaeological site on the edge of the Empty Quarter, once a famed caravan oasis dubbed the Atlantis of the Sands." },
      highlights: [{ ar: "آثار القلعة الأسطورية", en: "Lost Oasis Ruins" }, { ar: "رحلات الربع الخالي", en: "Empty Quarter Safari" }]
    },
    {
      id: "map-daymaniyat",
      name: { ar: "محمية جزر الديمانيات الطبيعية", en: "Daymaniyat Islands Nature Reserve" },
      category: "coast",
      categoryName: { ar: "شواطئ وبحار", en: "Coasts & Seas" },
      governorate: { ar: "محافظة مسقط", en: "Muscat Governorate", key: "muscat" },
      lat: 23.8583,
      lng: 58.0833,
      temp: "26°C",
      tempDesc: { ar: "٢٦°م • مياه كريستالية للغوص", en: "26°C • Crystal Snorkeling Waters" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Dimaniyat_Islands_2.jpg/960px-Dimaniyat_Islands_2.jpg",
      badge: { ar: "أرخبيل من ٩ جزر وشعاب مرجانية نادرة", en: "9-Island Coral & Turtle Archipelago" },
      description: { ar: "أجمل موقع للغوص والسنوركلينج في الخليج؛ ٩ جزر بكر تحيط بها شعاب مرجانية ملونة وسلاحف بحرية وأسماك استوائية نادرة.", en: "Protected archipelago of nine uninhabited islands renowned for vibrant coral reefs, swimming with sea turtles, and whale sharks." },
      highlights: [{ ar: "غوص مع السلاحف البحرية", en: "Swim with Turtles" }, { ar: "شعاب مرجانية بكر", en: "Pristine Coral Reefs" }]
    },
    {
      id: "map-bandar-khayran",
      name: { ar: "بندر الخيران والأخوار الفيروزية", en: "Bandar Al Khayran Coves" },
      category: "coast",
      categoryName: { ar: "شواطئ وبحار", en: "Coasts & Seas" },
      governorate: { ar: "محافظة مسقط", en: "Muscat Governorate", key: "muscat" },
      lat: 23.5167,
      lng: 58.7333,
      temp: "26°C",
      tempDesc: { ar: "٢٦°م • خلجان هادئة ومياه صافية", en: "26°C • Calm Turquoise Coves" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Bandar_Khayran%2C_Muscat%2C_Sultanate_of_Oman.jpg/960px-Bandar_Khayran%2C_Muscat%2C_Sultanate_of_Oman.jpg",
      badge: { ar: "مضايق ساحلية ساحرة بالقرب من مسقط", en: "Scenic Marine Fjords Near Muscat" },
      description: { ar: "مجموعة أخوار وجزر صخرية متداخلة بمياه زرقاء صافية مثالية لرحلات القوارب، الكاياك، التخييم الساحلي ومشاهدة الدلافين.", en: "Labyrinth of sheltered coves, limestone islands, and clear waters perfect for kayaking, yacht cruises, and snorkeling." },
      highlights: [{ ar: "تجديف كاياك ويخوت", en: "Kayaking & Cruises" }, { ar: "إطلالة بانورامية عالية", en: "Panoramic Viewpoint" }]
    },
    {
      id: "map-national-museum",
      name: { ar: "المتحف الوطني العُماني (مسقط)", en: "The National Museum of Oman" },
      category: "heritage",
      categoryName: { ar: "تراث وقلاع", en: "Heritage & Forts" },
      governorate: { ar: "محافظة مسقط", en: "Muscat Governorate", key: "muscat" },
      lat: 23.6114,
      lng: 58.5944,
      temp: "25°C",
      tempDesc: { ar: "٢٥°م • قاعات عرض عالمية مكيفة", en: "25°C • World-Class Galleries" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/National_museum_of_Oman.jpg/960px-National_museum_of_Oman.jpg",
      badge: { ar: "صرح ثقافي يوثّق ٥٠٠٠ عام من التاريخ", en: "Flagship Cultural Institution" },
      description: { ar: "أبرز صرح متحفي في السلطنة مقابل قصر العلم، يعرض آلاف المقتنيات النادرة من التاريخ البحري والعظمة الحضارية العُمانية بأحدث التقنيات.", en: "Oman's flagship museum opposite Al Alam Palace showcasing 5,000+ artifacts of maritime power, silverwork, and heritage." },
      highlights: [{ ar: "قاعة التاريخ البحري", en: "Maritime History Hall" }, { ar: "كنوز الخناجر والمخطوطات", en: "Rare Manuscripts & Silver" }]
    },
    {
      id: "map-jabreen-castle",
      name: { ar: "حصن جبرين (تحفة العمارة العُمانية)", en: "Jabreen Castle" },
      category: "heritage",
      categoryName: { ar: "تراث وقلاع", en: "Heritage & Forts" },
      governorate: { ar: "محافظة الداخلية", en: "Ad Dakhiliyah", key: "dakhiliyah" },
      lat: 22.9133,
      lng: 57.2583,
      temp: "25°C",
      tempDesc: { ar: "٢٥°م • نسيم واحات بهلاء وجبرين", en: "25°C • Oasis Breeze" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Jabrin_Castle_Courtyard_%28225446827%29.jpeg/960px-Jabrin_Castle_Courtyard_%28225446827%29.jpeg",
      badge: { ar: "قصر العلم والفلك والأسقف المزخرفة", en: "Palace of Scholars & Painted Ceilings" },
      description: { ar: "أجمل القصور التاريخية في عُمان؛ شُيّد في القرن السابع عشر ليكون منارة للعلم والفن، وتزينه أسقف خشبية مرسومة يدوياً وقاعة الشمس والقمر.", en: "17th-century masterpiece celebrated for its hand-painted wooden ceilings, astronomy halls, and exquisite Islamic calligraphy." },
      highlights: [{ ar: "قاعة الشمس والقمر", en: "Sun & Moon Hall" }, { ar: "أسقف خشبية مرسومة", en: "Hand-Painted Ceilings" }]
    },
    {
      id: "map-birkat-al-mouz",
      name: { ar: "بركة الموز وفلج الخطمين (اليونسكو)", en: "Birkat Al Mouz & Falaj Al Khatmeen" },
      category: "agriculture",
      categoryName: { ar: "واحات ومزارع", en: "Oases & Orchards" },
      governorate: { ar: "محافظة الداخلية", en: "Ad Dakhiliyah", key: "dakhiliyah" },
      lat: 22.9278,
      lng: 57.6694,
      temp: "24°C",
      tempDesc: { ar: "٢٤°م • ظلال بساتين الموز والنخيل", en: "24°C • Shaded Banana Groves" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Birkat_al_Mouz.jpg/960px-Birkat_al_Mouz.jpg",
      badge: { ar: "بوابة الجبل الأخضر وحارة السياني", en: "Gateway to Jebel Akhdar (UNESCO Falaj)" },
      description: { ar: "واحة ساحرة عند سفح الجبل الأخضر تضم أطلال حارة السياني الطينية، حصن بيت الرديدة، وفلج الخطمين المدرج بالتراث العالمي.", en: "Enchanting oasis village at the foot of Jebel Akhdar featuring banana plantations, mudbrick ruins, and a UNESCO-listed falaj." },
      highlights: [{ ar: "فلج الخطمين (اليونسكو)", en: "UNESCO Falaj System" }, { ar: "حصن بيت الرديدة", en: "Bait Al Redidah Fort" }]
    },
    {
      id: "map-oman-across-ages",
      name: { ar: "متحف عُمان عبر الزمان (ولاية منح)", en: "Oman Across Ages Museum" },
      category: "heritage",
      categoryName: { ar: "تراث وقلاع", en: "Heritage & Forts" },
      governorate: { ar: "محافظة الداخلية", en: "Ad Dakhiliyah", key: "dakhiliyah" },
      lat: 22.7961,
      lng: 57.5892,
      temp: "25°C",
      tempDesc: { ar: "٢٥°م • تجربة متحفية تفاعلية فائقة", en: "25°C • Cutting-Edge Interactive Museum" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/%D8%B2%D8%A7%D9%88%D9%8A%D8%A9_%D9%85%D9%86_%D8%B2%D9%88%D8%A7%D9%8A%D8%A7_%D9%85%D8%AA%D8%AD%D9%81_%D8%B9%D9%85%D8%A7%D9%86_%D8%B9%D8%A8%D8%B1_%D8%A7%D9%84%D8%B2%D9%85%D8%A7%D9%86.png/960px-%D8%B2%D8%A7%D9%88%D9%8A%D8%A9_%D9%85%D9%86_%D8%B2%D9%88%D8%A7%D9%8A%D8%A7_%D9%85%D8%AA%D8%AD%D9%81_%D8%B9%D9%85%D8%A7%D9%86_%D8%B9%D8%A8%D8%B1_%D8%A7%D9%84%D8%B2%D9%85%D8%A7%D9%86.png",
      badge: { ar: "أيقونة معمارية عالمية مستلهمة من جبال الحجر", en: "Award-Winning Architectural Icon" },
      description: { ar: "أحدث وأضخم متحف تفاعلي في المنطقة بتصميم هندسي مستلهم من جبال الحجر، يروي قصة عُمان من العصور الجيولوجية وحتى النهضة المتجددة.", en: "Monumental interactive museum inspired by the Al Hajar peaks, chronicling Oman's journey from geological origins to modern renaissance." },
      highlights: [{ ar: "قاعة عصر النهضة التفاعلية", en: "Interactive Renaissance Hall" }, { ar: "عمارة جبلية عالمية", en: "Iconic Architecture" }]
    },
    {
      id: "map-masirah-island",
      name: { ar: "جزيرة مصيرة (جزيرة الأمواج والرياح)", en: "Masirah Island" },
      category: "coast",
      categoryName: { ar: "شواطئ وبحار", en: "Coasts & Seas" },
      governorate: { ar: "محافظة الشرقية", en: "Sharqiyah Governorate", key: "sharqiyah" },
      lat: 20.4333,
      lng: 58.8500,
      temp: "25°C",
      tempDesc: { ar: "٢٥°م • رياح بحرية مثالية للرياضات المائية", en: "25°C • Ideal Kitesurfing Winds" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Masirah.jpg/960px-Masirah.jpg",
      badge: { ar: "أكبر جزر سلطنة عُمان وملاذ السلاحف", en: "Oman's Largest Island Paradise" },
      description: { ar: "جزيرة هادئة في بحر العرب يُبحر إليها بالعبارات البحرية، تشتهر بشواطئها الممتدة، تعشيش سلاحف الريماني، ورياضة الكايت سيرف العالمية.", en: "Oman's largest island reached by scenic ferry, famed for untouched beaches, loggerhead turtle nesting, and world-class kitesurfing." },
      highlights: [{ ar: "رياضة الكايت سيرف", en: "World-Class Kitesurfing" }, { ar: "شواطئ بكر ومأكولات بحرية", en: "Fresh Seafood & Beaches" }]
    },
    {
      id: "map-qalhat",
      name: { ar: "مدينة قلهات التاريخية (اليونسكو)", en: "Ancient City of Qalhat (UNESCO)" },
      category: "heritage",
      categoryName: { ar: "تراث وقلاع", en: "Heritage & Forts" },
      governorate: { ar: "محافظة الشرقية", en: "Sharqiyah Governorate", key: "sharqiyah" },
      lat: 22.6978,
      lng: 59.3736,
      temp: "26°C",
      tempDesc: { ar: "٢٦°م • إطلالة ساحلية تاريخية", en: "26°C • Historic Coastal Breeze" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Qalhat%2C_mausoleo_di_Bibi_Maryam%2C_xiv_secolo%2C_08.jpg/960px-Qalhat%2C_mausoleo_di_Bibi_Maryam%2C_xiv_secolo%2C_08.jpg",
      badge: { ar: "أول عاصمة بحرية أدرجت باليونسكو", en: "Medieval Maritime Port (UNESCO)" },
      description: { ar: "ميناء تجاري عظيم زاره الرحالة ابن بطوطة وماركو بولو، يتوسطه ضريح بيبي مريم الشامخ المطلّ على أمواج بحر عُمان.", en: "Medieval trade metropolis visited by Marco Polo and Ibn Battuta, crowned by the historic Mausoleum of Bibi Maryam." },
      highlights: [{ ar: "ضريح بيبي مريم", en: "Bibi Maryam Mausoleum" }, { ar: "آثار السور والميناء", en: "Medieval Harbor Ruins" }]
    },
    {
      id: "map-ibra-souq",
      name: { ar: "سوق الأربعاء وحارة المنزفة (إبراء)", en: "Ibra Wednesday Souq & Al Minzifa" },
      category: "souqs",
      categoryName: { ar: "أسواق وتراث", en: "Souqs & Markets" },
      governorate: { ar: "محافظة الشرقية", en: "Sharqiyah Governorate", key: "sharqiyah" },
      lat: 22.6906,
      lng: 58.5333,
      temp: "26°C",
      tempDesc: { ar: "٢٦°م • تراث الشرقية الأصيل", en: "26°C • Authentic Sharqiyah Heritage" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Ibra_street_scene.jpg/960px-Ibra_street_scene.jpg",
      badge: { ar: "السوق النسائي الفريد وقصور المنزفة", en: "Unique Ladies Market & Mud Mansions" },
      description: { ar: "تجربة ثقافية فريدة تجمع سوق الأربعاء النسائي التراثي وأزقة حارة المنزفة ذات البيوت المزخرفة والأبراج العتيقة.", en: "Rare cultural landmark combining Oman's famed Wednesday Ladies Market with the ornate ancestral mudbrick mansions of Al Minzifa." },
      highlights: [{ ar: "سوق الأربعاء النسائي", en: "Traditional Ladies Souq" }, { ar: "قصور حارة المنزفة", en: "Al Minzifa Quarter" }]
    },
    {
      id: "map-sohar-fort",
      name: { ar: "قلعة صحار وكورنيش صحار التاريخي", en: "Sohar Fort & Historic Corniche" },
      category: "heritage",
      categoryName: { ar: "تراث وقلاع", en: "Heritage & Forts" },
      governorate: { ar: "محافظة الباطنة", en: "Al Batinah Governorate", key: "batinah" },
      lat: 24.3622,
      lng: 56.7469,
      temp: "26°C",
      tempDesc: { ar: "٢٦°م • نسيم بحر عُمان الساحلي", en: "26°C • Sea of Oman Breeze" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Sohar_Fort_01.jpg/960px-Sohar_Fort_01.jpg",
      badge: { ar: "عاصمة عُمان البحرية وأرض السندباد", en: "Maritime Capital & Legend of Sinbad" },
      description: { ar: "قلعة بيضاء شامخة على شاطئ صحار تضم متحفاً يروي تاريخ النحاس والملاحة العُمانية، بجوار سوق صحار التاريخي وكورنيشها البديع.", en: "Glistening white coastal fortress housing a museum of ancient copper trade and maritime voyages, beside Sohar's lively waterfront." },
      highlights: [{ ar: "متحف قلعة صحار", en: "Sohar Fort Museum" }, { ar: "سوق وكورنيش صحار", en: "Waterfront & Souq" }]
    },
    {
      id: "map-rustaq-fort",
      name: { ar: "قلعة الرستاق وعين الكسفة الكبريتية", en: "Al Rustaq Fort & Ain Al Kasfah" },
      category: "heritage",
      categoryName: { ar: "تراث وقلاع", en: "Heritage & Forts" },
      governorate: { ar: "محافظة الباطنة", en: "Al Batinah Governorate", key: "batinah" },
      lat: 23.3908,
      lng: 57.4244,
      temp: "25°C",
      tempDesc: { ar: "٢٥°م • مياه كبريتية دافئة طبيعية", en: "25°C • Natural Thermal Springs" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Rustaq_banner.jpg/960px-Rustaq_banner.jpg",
      badge: { ar: "أضخم قلاع الباطنة وينابيع الاستشفاء", en: "Grand Citadel & Healing Hot Springs" },
      description: { ar: "قلعة تاريخية مهيبة بأربعة أبراج شاهقة كانت عاصمة عُمان قديماً، وتجاورها عين الكسفة الدافئة الغنية بالمعادن الطبيعية.", en: "Monumental four-tower fortress and former capital paired with Ain Al Kasfah's naturally heated mineral springs." },
      highlights: [{ ar: "برج الريح التاريخي", en: "Tower of the Wind" }, { ar: "عين الكسفة الاستشفائية", en: "Thermal Hot Springs" }]
    },
    {
      id: "map-wakan-village",
      name: { ar: "قرية وكان الجبلية المعلقة (وادي مستل)", en: "Wakan Mountain Village" },
      category: "agriculture",
      categoryName: { ar: "واحات ومزارع", en: "Oases & Orchards" },
      governorate: { ar: "محافظة الباطنة", en: "Al Batinah Governorate", key: "batinah" },
      lat: 23.1444,
      lng: 57.7372,
      temp: "18°C",
      tempDesc: { ar: "١٨°م • نسيم جبلي بارد فوق السحاب", en: "18°C • Crisp Cloud-Level Air" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Village_of_Wakan%2C_Oman.jpg/960px-Village_of_Wakan%2C_Oman.jpg",
      badge: { ar: "٧٠٠ درجة حجرية وسط بساتين المشمش", en: "700 Stone Steps & Apricot Terraces" },
      description: { ar: "قرية حالمة بارتفاع ٢٠٠٠ متر في وادي مستل تشتهر بمزارع المشمش والرمان والعنب وإطلالة مذهلة على السحب والوديان السحيقة.", en: "Picturesque 2,000m high mountain hamlet famous for terraced apricot and pomegranate orchards reached via 700 scenic stone steps." },
      highlights: [{ ar: "موسم أزهار المشمش", en: "Apricot Blossom Season" }, { ar: "مسار الدرجات الجبلية", en: "700-Step Trail" }]
    },
    {
      id: "map-bat-tombs",
      name: { ar: "مدافن بات والخطم والعين الأثرية (اليونسكو)", en: "Bat, Al-Khutm & Al-Ayn Tombs (UNESCO)" },
      category: "heritage",
      categoryName: { ar: "تراث وقلاع", en: "Heritage & Forts" },
      governorate: { ar: "محافظة الظاهرة", en: "Al Dhahirah Governorate", key: "dhahirah" },
      lat: 23.2683,
      lng: 56.7444,
      temp: "26°C",
      tempDesc: { ar: "٢٦°م • سماء صافية وإطلالة جبل المشط", en: "26°C • Clear Skies & Jebel Misht View" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Bat_Oman.jpg/960px-Bat_Oman.jpg",
      badge: { ar: "آثار العصر البرونزي منذ ٥٠٠٠ عام", en: "5,000-Year-Old Bronze Age Necropolis" },
      description: { ar: "أكمل مجمع أثري للمدافن والأبراج الحجرية من الألفية الثالثة قبل الميلاد في العالم، يقف بشموخ أمام جدار جبل المشط المهيب.", en: "The world's most complete Bronze Age beehive-tomb necropolis dating to 3000 BCE, framed dramatically by Jebel Misht." },
      highlights: [{ ar: "أبراج ومدافن خلية النحل", en: "Beehive Stone Tombs" }, { ar: "إطلالة جبل المشط", en: "Jebel Misht Backdrop" }]
    },
    {
      id: "map-wadi-damm",
      name: { ar: "وادي ضم والبرك الصخرية (عبري)", en: "Wadi Damm Rock Pools (Ibri)" },
      category: "wadis",
      categoryName: { ar: "أودية وشلالات", en: "Wadis & Waterfalls" },
      governorate: { ar: "محافظة الظاهرة", en: "Al Dhahirah Governorate", key: "dhahirah" },
      lat: 23.3167,
      lng: 56.8667,
      temp: "24°C",
      tempDesc: { ar: "٢٤°م • برك جبلية باردة وصافية", en: "24°C • Cool Canyon Pools" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Water_flows_in_Wadi_Dam%2C_where_the_picturesque_nature_and_mountains_are_located.jpg/960px-Water_flows_in_Wadi_Dam%2C_where_the_picturesque_nature_and_mountains_are_located.jpg",
      badge: { ar: "أجمل الوديان المخفية بمحافظة الظاهرة", en: "Al Dhahirah's Hidden Canyon Oasis" },
      description: { ar: "وادٍ جبلي مدهش يحتضن بركاً مائية زمردية محفورة في الصخور الملساء وتشكيلات طبيعية رائعة على مقربة من آثار بات.", en: "Scenic desert canyon boasting sculpted smooth-rock freshwater pools and natural waterfalls near the historic Bat tombs." },
      highlights: [{ ar: "برك سباحة صخرية", en: "Natural Rock Pools" }, { ar: "مسار مشي جبلي سهل", en: "Scenic Canyon Walk" }]
    },
    {
      id: "map-jebel-harim",
      name: { ar: "جبل حارم وأحافير البحار القديمة (مسندم)", en: "Jebel Harim — Mountain of Women" },
      category: "mountains",
      categoryName: { ar: "قمم وجبال", en: "Peaks & Mountains" },
      governorate: { ar: "محافظة مسندم", en: "Musandam Governorate", key: "musandam" },
      lat: 25.9781,
      lng: 56.2442,
      temp: "19°C",
      tempDesc: { ar: "١٩°م • قمة مسندم الأعلى (٢٠٨٧م)", en: "19°C • Musandam's Highest Peak (2,087m)" },
      image: "https://upload.wikimedia.org/wikipedia/commons/9/93/JEBEL_HARIM_2024.jpg",
      badge: { ar: "أحافير بحرية عمرها ٢٥٠ مليون عام", en: "250-Million-Year-Old Marine Fossils" },
      description: { ar: "أعلى قمم مسندم حيث تمتزج إطلالات المضايق العميقة بمتحف مفتوح للأحافير البحرية والأسماك المتحجرة المحفوظة في الصخور الجبلية.", en: "Musandam's tallest summit at 2,087m, famous for ancient fossilized sea creatures embedded in high mountain limestone and epic fjord panoramas." },
      highlights: [{ ar: "جدار الأحافير البحرية", en: "Ancient Fossil Wall" }, { ar: "سفاري جبلي بالدفع الرباعي", en: "4x4 Mountain Safari" }]
    },
    /* ------------------------------------------------------------------------
       معالم إضافية في محافظة الوسطى (Al Wusta — 7 معالم إضافية -> 13 معلماً)
       ------------------------------------------------------------------------ */
    {
      id: "map-duqm-beach",
      name: { ar: "شاطئ الدقم الساحلي والكورنيش البحري", en: "Duqm Beach & Seafront" },
      category: "coast",
      categoryName: { ar: "شواطئ وبحار", en: "Coasts & Seas" },
      governorate: { ar: "محافظة الوسطى", en: "Al Wusta Governorate", key: "wusta" },
      lat: 19.6561,
      lng: 57.7058,
      temp: "26°C",
      tempDesc: { ar: "٢٦°م • نسيم بحر العرب المنعش", en: "26°C • Fresh Arabian Sea Breeze" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Duqm.jpg/960px-Duqm.jpg",
      badge: { ar: "واجهة الدقم السياحية الممتدة", en: "Duqm's Sweeping Golden Coastline" },
      description: { ar: "شاطئ رملي ذهبي ممتد على طول ساحل الدقم بمياه صافية وهواء معتدل صيفاً بفضل تيارات بحر العرب الموسمية.", en: "Sweeping golden shoreline along Duqm blessed with mild summer breezes and serene Arabian Sea waters." },
      highlights: [{ ar: "رمال ذهبية ممتدة", en: "Expansive Golden Beach" }, { ar: "طقس صيفي معتدل", en: "Mild Summer Climate" }]
    },
    {
      id: "map-ras-duqm",
      name: { ar: "مرفأ الصيد التاريخي برأس الدقم", en: "Duqm Historic Fishing Port" },
      category: "coast",
      categoryName: { ar: "شواطئ وبحار", en: "Coasts & Seas" },
      governorate: { ar: "محافظة الوسطى", en: "Al Wusta Governorate", key: "wusta" },
      lat: 19.6694,
      lng: 57.7219,
      temp: "26°C",
      tempDesc: { ar: "٢٦°م • أجواء بحرية وصيد تقليدي", en: "26°C • Maritime & Fishing Atmosphere" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Duqm_Fishing_Port.jpg/960px-Duqm_Fishing_Port.jpg",
      badge: { ar: "أكبر مرفأ للصيد البحري بالسلطنة", en: "Oman's Premier Multi-Purpose Fishing Harbor" },
      description: { ar: "مرفأ بحري حيوي يجمع بين قوارب الصيادين العُمانيين التقليدية ومزاد الأسماك الطازجة وإطلالة رائعة على بحر العرب.", en: "Bustling coastal harbor uniting traditional Omani fishing boats, fresh morning seafood markets, and open sea vistas." },
      highlights: [{ ar: "سوق الأسماك الطازجة", en: "Fresh Seafood Market" }, { ar: "قوارب الصيد التقليدية", en: "Traditional Fishing Boats" }]
    },
    {
      id: "map-al-kahil-lagoon",
      name: { ar: "البحيرات الوردية الساحرة (خور الكحل — الجازر)", en: "Al Kahil Pink Lagoons (Al Jazer)" },
      category: "coast",
      categoryName: { ar: "شواطئ وبحار", en: "Coasts & Seas" },
      governorate: { ar: "محافظة الوسطى", en: "Al Wusta Governorate", key: "wusta" },
      lat: 18.6167,
      lng: 56.6667,
      temp: "26°C",
      tempDesc: { ar: "٢٦°م • مياه وردية طبيعية نادرة", en: "26°C • Natural Pink Saltwater Lagoons" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Dunst_Oman_scan0251_-_Pink_Lagoon.jpg/960px-Dunst_Oman_scan0251_-_Pink_Lagoon.jpg",
      badge: { ar: "ظاهرة طبيعية وردية نادرة في الشرق الأوسط", en: "Rare Natural Pink Salt Lagoons" },
      description: { ar: "بحيرات ساحلية تتلون مياهها باللون الوردي الفاتن بفعل الطحالب والملوحة الطبيعية في ولاية الجازر، وتعد لوحة فوتوغرافية استثنائية.", en: "Surreal coastal saltwater lagoons in Al Jazer glowing naturally in pink hues due to microalgae and salt minerals." },
      highlights: [{ ar: "مياه وردية طبيعية", en: "Natural Pink Waters" }, { ar: "تصوير طبيعي نادر", en: "Unique Photography Spot" }]
    },
    {
      id: "map-al-jazer-coast",
      name: { ar: "ساحل الجازر ووادي الشويمية الصخري", en: "Al Jazer Coast & Wadi Shuwaymiyah" },
      category: "wadis",
      categoryName: { ar: "أودية وشلالات", en: "Wadis & Waterfalls" },
      governorate: { ar: "محافظة الوسطى", en: "Al Wusta Governorate", key: "wusta" },
      lat: 17.9167,
      lng: 55.5667,
      temp: "25°C",
      tempDesc: { ar: "٢٥°م • جروف جيرية وواحات ساحلية", en: "25°C • Limestone Cliffs & Coastal Oasis" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Dunst_Oman_scan0302_-_Wadi_Shuwaymiyah.jpg/960px-Dunst_Oman_scan0302_-_Wadi_Shuwaymiyah.jpg",
      badge: { ar: "أخاديد صخرية شاهقة تلتقي بالبحر", en: "Towering Limestone Canyons by the Sea" },
      description: { ar: "أحد أروع الأودية الجيرية الممتدة نحو ساحل الجازر وجنوب الوسطى، يتميز بجدران صخرية منحوتة وبرك مائية وشواطئ بكر.", en: "Dramatic limestone gorge stretching toward the southern Al Wusta coast with sculpted canyon walls and pristine beaches." },
      highlights: [{ ar: "أخاديد جيرية مهيبة", en: "Sculpted Limestone Gorge" }, { ar: "تخييم ساحلي بري", en: "Wild Coastal Camping" }]
    },
    {
      id: "map-haima-desert",
      name: { ar: "ولاية هيماء وصحراء جدة الحراسيس", en: "Haima & Jiddat Al Harasis Plains" },
      category: "desert",
      categoryName: { ar: "صحراء وفلك", en: "Desert & Stars" },
      governorate: { ar: "محافظة الوسطى", en: "Al Wusta Governorate", key: "wusta" },
      lat: 19.9297,
      lng: 56.2756,
      temp: "28°C",
      tempDesc: { ar: "٢٨°م • سماء صافية للرصد الفلكي", en: "28°C • Crystal-Clear Stargazing Skies" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Road_near_Haima%2C_Oman.jpg/960px-Road_near_Haima%2C_Oman.jpg",
      badge: { ar: "قلب محافظة الوسطى وبوابة الصحراء المفتوحة", en: "Heart of Al Wusta & Starry Plains" },
      description: { ar: "عاصمة محافظة الوسطى ومحطة القوافل والرحلات العابرة بين مسقط وصلالة؛ تمتاز بسهولها الصحراوية المفتوحة وسمائها الخالية من التلوث الضوئي.", en: "Administrative heart of Al Wusta and historic desert crossroads between Muscat and Salalah, offering pristine night skies." },
      highlights: [{ ar: "رصد النجوم والمجرة", en: "Dark-Sky Stargazing" }, { ar: "حياة البادية الأصيلة", en: "Authentic Bedouin Heritage" }]
    },
    {
      id: "map-shannah-port",
      name: { ar: "ميناء شنة والساحل الشرقي لمحوت", en: "Shannah Jetty & Mahout Coast" },
      category: "coast",
      categoryName: { ar: "شواطئ وبحار", en: "Coasts & Seas" },
      governorate: { ar: "محافظة الوسطى", en: "Al Wusta Governorate", key: "wusta" },
      lat: 20.7547,
      lng: 58.6503,
      temp: "26°C",
      tempDesc: { ar: "٢٦°م • نسيم البحر وممر العبارات", en: "26°C • Sea Breeze & Ferry Crossing" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Al_Ashkharah_Coastal_Road_near_the_Shannah_Port%2C_Ash_Sharqiyah_South%2C_Eastern_Oman_%28June_2014%29.jpg/960px-Al_Ashkharah_Coastal_Road_near_the_Shannah_Port%2C_Ash_Sharqiyah_South%2C_Eastern_Oman_%28June_2014%29.jpg",
      badge: { ar: "بوابة العبور البحري إلى جزيرة مصيرة", en: "Scenic Ferry Gateway to Masirah Island" },
      description: { ar: "نقطة الانطلاق البحرية الساحرة بولاية محوت نحو جزيرة مصيرة، تحفّها شواطئ بكر ومصائد طبيعية للأسماك والطيور البحرية.", en: "Scenic maritime gateway in Wilayat Mahout for ferries crossing to Masirah Island, flanked by untouched coastal flats." },
      highlights: [{ ar: "رحلة العبارة البحرية", en: "Scenic Sea Ferry" }, { ar: "سواحل محوت الهادئة", en: "Serene Mahout Coast" }]
    },
    {
      id: "map-ras-markaz",
      name: { ar: "رأس مركز وجروف ساحل الوسطى", en: "Ras Markaz Coastal Cliffs" },
      category: "coast",
      categoryName: { ar: "شواطئ وبحار", en: "Coasts & Seas" },
      governorate: { ar: "محافظة الوسطى", en: "Al Wusta Governorate", key: "wusta" },
      lat: 19.1667,
      lng: 57.7833,
      temp: "25°C",
      tempDesc: { ar: "٢٥°م • جروف شاهقة ورياح بحر العرب", en: "25°C • Dramatic Cliffs & Sea Winds" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Dunst_Oman_scan01244.jpg/960px-Dunst_Oman_scan01244.jpg",
      badge: { ar: "إطلالات بانورامية آسرة على بحر العرب", en: "Panoramic Arabian Sea Headlands" },
      description: { ar: "نتوء ساحلي مهيب جنوب الدقم تحيط به الجروف الصخرية والشواطئ الفسيحة، ويوفر مشاهد غروب وشروق استثنائية فوق المحيط الهندي.", en: "Dramatic coastal promontory south of Duqm framed by rugged cliffs, quiet bays, and unforgettable ocean sunrises." },
      highlights: [{ ar: "جروف بحرية شاهقة", en: "Dramatic Sea Cliffs" }, { ar: "شواطئ بكر للتخييم", en: "Pristine Beachfront" }]
    },
    /* ------------------------------------------------------------------------
       معالم إضافية في وسط عُمان (الداخلية: الحمراء، إزكي، سمائل، منح، تنوف، غول، فنجاء)
       ------------------------------------------------------------------------ */
    {
      id: "map-al-hamra",
      name: { ar: "حارة الحمراء القديمة وبيت الصفاة التراثي", en: "Al Hamra Old Town & Bait Al Safah" },
      category: "heritage",
      categoryName: { ar: "تراث وقلاع", en: "Heritage & Forts" },
      governorate: { ar: "محافظة الداخلية", en: "Ad Dakhiliyah", key: "dakhiliyah" },
      lat: 23.1189,
      lng: 57.2875,
      temp: "24°C",
      tempDesc: { ar: "٢٤°م • أجواء واحة النخيل والبيوت الطينية", en: "24°C • Mudbrick Heritage Oasis" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Al_Hamra_Oman_1.jpg/960px-Al_Hamra_Oman_1.jpg",
      badge: { ar: "أقدم البيوت الطينية متعددة الطوابق في عُمان", en: "400-Year-Old Multi-Story Mudbrick Town" },
      description: { ar: "بلدة تاريخية عريقة يعود عمرها لـ ٤٠٠ عام ببيوت طينية شاهقة ومتحف بيت الصفاة الحي الذي يعرض الحرف والطبخ العُماني التقليدي.", en: "400-year-old mudbrick oasis town home to Bait Al Safah living museum demonstrating traditional Omani breadmaking, coffee, and crafts." },
      highlights: [{ ar: "متحف بيت الصفاة الحي", en: "Bait Al Safah Living Museum" }, { ar: "أزقة طينية أثرية", en: "Historic Adobe Alleys" }]
    },
    {
      id: "map-izki-yemen",
      name: { ar: "حارة اليمن الأثرية وفلج الملكي (إزكي)", en: "Harat Al Yemen & Falaj Al Malki (Izki)" },
      category: "heritage",
      categoryName: { ar: "تراث وقلاع", en: "Heritage & Forts" },
      governorate: { ar: "محافظة الداخلية", en: "Ad Dakhiliyah", key: "dakhiliyah" },
      lat: 22.9333,
      lng: 57.7667,
      temp: "25°C",
      tempDesc: { ar: "٢٥°م • قلب عُمان التاريخي العريق", en: "25°C • Ancient Heart of Oman" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Izki_old_city.jpg/960px-Izki_old_city.jpg",
      badge: { ar: "أقدم حاضرة عُمانية وفلج الملكي (اليونسكو)", en: "Oman's Oldest Settlement & UNESCO Falaj" },
      description: { ar: "تُعد إزكي أقدم مستوطنة مأهولة في وسط عُمان؛ تحتضن حارة اليمن المسورة بأبراجها العتيقة وفلج الملكي المدرج بالتراث العالمي.", en: "Widely regarded as Oman's oldest settlement, showcasing the walled mudbrick quarter of Harat Al Yemen and the UNESCO-listed Falaj Al Malki." },
      highlights: [{ ar: "فلج الملكي (اليونسكو)", en: "UNESCO Falaj Al Malki" }, { ar: "حارة اليمن المسوّرة", en: "Walled Old Quarter" }]
    },
    {
      id: "map-samail-fort",
      name: { ar: "حصن سمائل التاريخي وواحة الفيحاء", en: "Samail Fort & Oasis" },
      category: "heritage",
      categoryName: { ar: "تراث وقلاع", en: "Heritage & Forts" },
      governorate: { ar: "محافظة الداخلية", en: "Ad Dakhiliyah", key: "dakhiliyah" },
      lat: 23.3067,
      lng: 57.9711,
      temp: "26°C",
      tempDesc: { ar: "٢٦°م • بوابة وسط عُمان الخضراء", en: "26°C • Green Gateway to Central Oman" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Reflected_Heritage_-_Samail_Fort.jpg/960px-Reflected_Heritage_-_Samail_Fort.jpg",
      badge: { ar: "قلعة جبلية مهيبة ومسجد المضمار التاريخي", en: "Cliffside Citadel & Historic Oasis" },
      description: { ar: "حصن تاريخي شامخ يتوسط واحات النخيل الغنّاء في ولاية سمائل، بوابة محافظة الداخلية وموطن مسجد المضمار أحد أقدم مساجد عُمان.", en: "Commanding hilltop fortress surrounded by lush date palm oases in Samail, gateway to Oman's interior and home to Al-Mudmar Mosque." },
      highlights: [{ ar: "حصن سمائل الشامخ", en: "Samail Hilltop Fort" }, { ar: "بساتين النخيل والأفلاج", en: "Lush Palm Oases" }]
    },
    {
      id: "map-manah-bilad",
      name: { ar: "حارة البلاد الأثرية بولاية منح", en: "Harat Al Bilad Heritage Quarter (Manah)" },
      category: "heritage",
      categoryName: { ar: "تراث وقلاع", en: "Heritage & Forts" },
      governorate: { ar: "محافظة الداخلية", en: "Ad Dakhiliyah", key: "dakhiliyah" },
      lat: 22.7994,
      lng: 57.5994,
      temp: "25°C",
      tempDesc: { ar: "٢٥°م • أصالة العمارة الطينية الوسطى", en: "25°C • Classic Mudbrick Architecture" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Old_town_Manah%2C_Oman_-_49506226333.jpg/960px-Old_town_Manah%2C_Oman_-_49506226333.jpg",
      badge: { ar: "أكثر من ٣٧٠ بيتاً طينياً ومساجد بمحاريب أثرية", en: "370+ Mudbrick Homes & Carved Mihrabs" },
      description: { ar: "واحدة من أروع الحارات العُمانية المسوّرة في وسط السلطنة؛ تضم أربعة أبواب تاريخية ومساجد عتيقة تشتهر بمحاريبها الجصية المزخرفة النادرة.", en: "Remarkably preserved walled oasis town featuring 370+ adobe houses, four monumental gates, and mosques renowned for intricately carved plaster mihrabs." },
      highlights: [{ ar: "المحاريب الجصية النادرة", en: "Carved Plaster Mihrabs" }, { ar: "أسوار وأبواب الحارة", en: "Ancient Walled Gates" }]
    },
    {
      id: "map-tanuf-ruins",
      name: { ar: "أطلال تنوف التاريخية وسد وادي تنوف", en: "Tanuf Historic Ruins & Wadi Dam" },
      category: "wadis",
      categoryName: { ar: "أودية وشلالات", en: "Wadis & Waterfalls" },
      governorate: { ar: "محافظة الداخلية", en: "Ad Dakhiliyah", key: "dakhiliyah" },
      lat: 23.0419,
      lng: 57.4658,
      temp: "24°C",
      tempDesc: { ar: "٢٤°م • بحيرة جبلية وأطلال تاريخية", en: "24°C • Mountain Lake & Ruins" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Tanuf-Ruins.jpg/960px-Tanuf-Ruins.jpg",
      badge: { ar: "تاريخ عريق وبحيرة وادي تنوف الساحرة", en: "Historic Mudbrick Ruins & Canyon Dam" },
      description: { ar: "تقع بين نزوى وبهلاء عند سفوح الجبل الأخضر؛ تجمع بين أطلال قرية تنوف القديمة وفلجها الجاري وسد وادي تنوف ذي المياه الفيروزية.", en: "Nestled between Nizwa and Bahla at the foothills of Jebel Akhdar, combining atmospheric adobe ruins with a scenic mountain canyon reservoir." },
      highlights: [{ ar: "بحيرة وسد وادي تنوف", en: "Wadi Tanuf Reservoir" }, { ar: "أطلال القرية القديمة", en: "Historic Village Ruins" }]
    },
    {
      id: "map-wadi-ghul",
      name: { ar: "وادي غول وقرية النخر (مضيق جبل شمس)", en: "Wadi Ghul & Al Nakhr Gorge" },
      category: "wadis",
      categoryName: { ar: "أودية وشلالات", en: "Wadis & Waterfalls" },
      governorate: { ar: "محافظة الداخلية", en: "Ad Dakhiliyah", key: "dakhiliyah" },
      lat: 23.1517,
      lng: 57.2069,
      temp: "20°C",
      tempDesc: { ar: "٢٠°م • نسيم أخدود جراند كانيون العرب", en: "20°C • Grand Canyon Floor Breeze" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Ghul_village_and_Wadi_Nakhar.jpg/960px-Ghul_village_and_Wadi_Nakhar.jpg",
      badge: { ar: "القرية المعلقة وأعمق أخدود صخري بالمنطقة", en: "Cliffside Village & Arabia's Deepest Gorge" },
      description: { ar: "مضيق مهيب يمتد في قلب جبل شمس وتحتضنه قرية غول التراثية وقرية النخر الشهيرة بنسج البسط الصوفية العُمانية اليدوية.", en: "Breathtaking canyon floor beneath Jebel Shams flanked by the abandoned stone village of Ghul and traditional rug-weaving hamlet of Al Nakhr." },
      highlights: [{ ar: "مضيق وادي النخر", en: "Wadi Al Nakhr Gorge" }, { ar: "نسج السجاد التقليدي", en: "Handwoven Omani Rugs" }]
    },
    {
      id: "map-fanja-wadi",
      name: { ar: "وادي فنجاء وسوق فنجاء للحرف الفخارية", en: "Wadi Fanja & Heritage Pottery Souq" },
      category: "souqs",
      categoryName: { ar: "أسواق وتراث", en: "Souqs & Markets" },
      governorate: { ar: "محافظة الداخلية", en: "Ad Dakhiliyah", key: "dakhiliyah" },
      lat: 23.4578,
      lng: 58.1119,
      temp: "26°C",
      tempDesc: { ar: "٢٦°م • بوابة الداخلية النابضة بالحياة", en: "26°C • Vibrant Interior Gateway" },
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Dunst_Oman_scan0126_-_Fanja.jpg/960px-Dunst_Oman_scan0126_-_Fanja.jpg",
      badge: { ar: "أشهر أسواق الفخار والسعفيات وواحة فنجاء", en: "Renowned Pottery Market & Palm Valley" },
      description: { ar: "أول محطة ترحّب بالمسافر نحو وسط عُمان؛ تشتهر بوادٍ جارٍ وبساتين نخيل وسوق فنجاء التاريخي للتحف الفخارية والفضيات والسعفيات.", en: "Welcoming gateway into Central Oman famed for its perennial palm valley and traditional souq brimming with pottery, silver, and palm-frond crafts." },
      highlights: [{ ar: "سوق الفخار والتحف", en: "Pottery & Craft Souq" }, { ar: "مجرى وادي فنجاء", en: "Wadi Fanja Oasis" }]
    }
  ],

  /* ==========================================================================
     TOUR OPERATOR COMPANIES (شركات سياحية افتراضية قادرة على استقبال رحلتك)
     ========================================================================== */
  tourCompanies: [
    {
      id: "co-jom-luxury",
      name: { ar: "شركة جُمْ للرحلات الفاخرة والاستكشاف", en: "JOM Luxury Expeditions" },
      tagline: { ar: "تغطية شاملة لجميع محافظات السلطنة ببرامج VIP مخصصة", en: "Full-Sultanate bespoke VIP & private expedition specialists" },
      tier: { ar: "فاخر VIP", en: "Luxury VIP" },
      rating: 4.9,
      reviewsCount: 342,
      basePerDayOmr: 68,
      phone: "96890001001",
      isAllOman: true,
      governorates: ["muscat", "dhofar", "dakhiliyah", "sharqiyah", "wusta", "musandam", "batinah", "dhahirah", "buraimi"],
      specialties: [
        { ar: "رحلات خاصة شاملة", en: "Full Custom Tours" },
        { ar: "سيارات دفع رباعي حديثة", en: "Luxury 4x4 Fleet" },
        { ar: "حجوزات منتجعات 5 نجوم", en: "5-Star Stays" }
      ],
      services: [
        { ar: "مرشد عُماني معتمد", en: "Certified Omani Guide" },
        { ar: "استقبال وتوديع بالمطار", en: "Airport Transfers" },
        { ar: "تنظيم كامل للتصاريح", en: "Full Logistics" }
      ]
    },
    {
      id: "co-afaq-oman",
      name: { ar: "شركة آفاق عُمان الشاملة للسفر والسياحة", en: "Afaq Oman Grand Travel" },
      tagline: { ar: "برامج عائلية ومجموعات خاصة تغطي الشمال والوسطى والجنوب", en: "Family-friendly & private group journeys across all 9 regions" },
      tier: { ar: "متوازن وعائلي", en: "Family & Comfort" },
      rating: 4.8,
      reviewsCount: 289,
      basePerDayOmr: 45,
      phone: "96890001002",
      isAllOman: true,
      governorates: ["muscat", "dhofar", "dakhiliyah", "sharqiyah", "wusta", "musandam", "batinah", "dhahirah", "buraimi"],
      specialties: [
        { ar: "رحلات عائلية مريحة", en: "Family Journeys" },
        { ar: "تغطية 9 محافظات", en: "All 9 Regions" },
        { ar: "أسعار مرنة ومناسبة", en: "Flexible Packages" }
      ],
      services: [
        { ar: "حافلات وسيارات عائلية", en: "Family SUVs & Vans" },
        { ar: "حجوزات فنادق متنوعة", en: "Curated Hotels" },
        { ar: "دعم على مدار الساعة", en: "24/7 Trip Support" }
      ]
    },
    {
      id: "co-wusta-wahiba",
      name: { ar: "شركة كثبان الوسطى ووهيبة للسفاري", en: "Al Wusta & Wahiba Dunes Safari" },
      tagline: { ar: "خبراء الدقم، بر الحكمان، رمال الخلوف البيضاء، ورمال وهيبة", en: "Specialists in Duqm, Bar Al Hikman, Sugar Dunes & Wahiba Sands" },
      tier: { ar: "مغامرة وتخييم فاخر", en: "Desert & Glamping" },
      rating: 4.9,
      reviewsCount: 194,
      basePerDayOmr: 55,
      phone: "96890001003",
      isAllOman: false,
      governorates: ["wusta", "sharqiyah", "muscat", "dhofar"],
      specialties: [
        { ar: "خبراء محافظة الوسطى", en: "Al Wusta Experts" },
        { ar: "تخييم فلكي فاخر", en: "Stargazing Glamping" },
        { ar: "قيادة الكثبان البيضاء", en: "Sugar Dunes 4x4" }
      ],
      services: [
        { ar: "سائقو صحراء محترفون", en: "Pro Desert Drivers" },
        { ar: "مخيمات مجهزة بالكامل", en: "Equipped Desert Camps" },
        { ar: "وجبات شواء عُمانية", en: "Traditional Omani BBQ" }
      ]
    },
    {
      id: "co-shumookh-hajar",
      name: { ar: "شركة شموخ الحجر للمغامرات الجبلية والأودية", en: "Shumookh Al Hajar Adventures" },
      tagline: { ar: "رحلات الجبل الأخضر، جبل شمس، الأودية، والكهوف الجيولوجية ومضايق الشمال", en: "Al Hajar peaks, canyon hikes, wadi swims, caves & northern fjords" },
      tier: { ar: "مغامرات وطبيعة", en: "Mountain & Canyoning" },
      rating: 4.9,
      reviewsCount: 267,
      basePerDayOmr: 52,
      phone: "96890001004",
      isAllOman: false,
      governorates: ["dakhiliyah", "muscat", "batinah", "dhahirah", "buraimi", "musandam", "sharqiyah"],
      specialties: [
        { ar: "هايكنج جبل شمس والأخضر", en: "High-Altitude Hiking" },
        { ar: "مغامرات الأودية والكهوف", en: "Wadis & Caves" },
        { ar: "القرى الجبلية المعلقة", en: "Mountain Villages" }
      ],
      services: [
        { ar: "معدات سلامة وتسلق", en: "Safety & Trek Gear" },
        { ar: "نُزُل تراثية وجبلية", en: "Mountain Eco-Lodges" },
        { ar: "تصوير احترافي للرحلة", en: "Trip Photography" }
      ]
    }
  ],

  /* ==========================================================================
     OMAN OFFICIAL & ICONIC HIKING TRAILS (مسارات الهايكنج في سلطنة عُمان)
     Continuous multi-waypoint GPS paths from Start Point to End Point
     ========================================================================== */
  hikingTrails: [
    {
      id: "trail-w6-balcony",
      code: "W6",
      governorate: { key: "dakhiliyah", ar: "محافظة الداخلية • جبل شمس", en: "Al Dakhiliyah • Jebel Shams" },
      name: { ar: "مسار ممشى الشرفة (جبل شمس)", en: "Balcony Walk (Jebel Shams W6)" },
      startName: { ar: "قرية الخطيم (نقطة البداية)", en: "Al Khitaym Village (Start)" },
      endName: { ar: "قرية ساب بني خميس المهجورة (النهاية)", en: "As Sab Abandoned Village (End)" },
      distance: { ar: "4 كم (ذهاب) • 8 كم (ذهاب وعودة)", en: "4 km one-way • 8 km round-trip" },
      duration: { ar: "3 – 4 ساعات", en: "3 – 4 hours" },
      elevation: { ar: "1,900 متر", en: "1,900 m" },
      difficulty: "moderate",
      difficultyLabel: { ar: "متوسط", en: "Moderate" },
      color: "#D97706",
      description: {
        ar: "أشهر مسار هايكنج في سلطنة عُمان، يمتد على حافة وادي النخر (جراند كانيون العرب) وصولاً إلى القرية الجبلية التاريخية المهجورة وبحيرتها المخفية.",
        en: "Oman's most iconic canyon rim hike hugging the cliffs of Wadi Nakhr (Grand Canyon of Arabia) all the way to the historic cliffside village of As Sab."
      },
      waypoints: [
        [23.2044, 57.1975],
        [23.2082, 57.1996],
        [23.2121, 57.2028],
        [23.2165, 57.2051],
        [23.2208, 57.2039],
        [23.2251, 57.2059],
        [23.2292, 57.2078]
      ]
    },
    {
      id: "trail-w18b-three-villages",
      code: "W18b",
      governorate: { key: "dakhiliyah", ar: "محافظة الداخلية • الجبل الأخضر", en: "Al Dakhiliyah • Jebel Akhdar" },
      name: { ar: "مسار القرى الثلاث (الجبل الأخضر)", en: "Three Villages Walk (Jebel Akhdar W18b)" },
      startName: { ar: "قرية العقر (البداية)", en: "Al Aqur Village (Start)" },
      endName: { ar: "قرية الشريجة (النهاية)", en: "Ash Shirayjah Village (End)" },
      distance: { ar: "3.5 كم", en: "3.5 km" },
      duration: { ar: "2 ساعة", en: "2 hours" },
      elevation: { ar: "2,000 متر", en: "2,000 m" },
      difficulty: "easy",
      difficultyLabel: { ar: "سهل – متوسط", en: "Easy – Moderate" },
      color: "#15803D",
      description: {
        ar: "مسار بانورامي ساحر يربط القرى المعلقة بين مدرجات الرمان والورد الجبلي ومجاري الأفلاج القديمة في قلب الجبل الأخضر.",
        en: "Scenic terrace hike linking hanging mountain villages through pomegranate orchards, rose gardens, and ancient aflaj water channels."
      },
      waypoints: [
        [23.0748, 57.6615],
        [23.0725, 57.6594],
        [23.0704, 57.6568],
        [23.0682, 57.6548],
        [23.0659, 57.6531],
        [23.0631, 57.6512]
      ]
    },
    {
      id: "trail-wadi-shab",
      code: "E12",
      governorate: { key: "sharqiyah", ar: "محافظة جنوب الشرقية • صور", en: "South Al Sharqiyah • Sur" },
      name: { ar: "مسار وادي شاب إلى الكهف المائي", en: "Wadi Shab Trail to Hidden Water Cave" },
      startName: { ar: "معبر قوارب وادي شاب (البداية)", en: "Wadi Shab Boat Crossing (Start)" },
      endName: { ar: "الكهف المائي والشلال الداخلي (النهاية)", en: "Hidden Water Cave & Waterfall (End)" },
      distance: { ar: "4.5 كم", en: "4.5 km" },
      duration: { ar: "2.5 – 3 ساعات", en: "2.5 – 3 hours" },
      elevation: { ar: "120 متر", en: "120 m" },
      difficulty: "moderate",
      difficultyLabel: { ar: "متوسط", en: "Moderate" },
      color: "#0284C7",
      description: {
        ar: "مسار ممتد داخل أخدود صخري مهيب بين مزارع الموز والنخيل والبرك الفيروزية الصافية حتى الوصول إلى الشلال السري داخل الكهف المائي.",
        en: "Canyon trail winding past banana plantations and emerald natural pools deep into the gorge, culminating at a hidden waterfall cave."
      },
      waypoints: [
        [22.8384, 59.2454],
        [22.8351, 59.2415],
        [22.8312, 59.2374],
        [22.8278, 59.2330],
        [22.8240, 59.2292],
        [22.8205, 59.2261],
        [22.8172, 59.2228]
      ]
    },
    {
      id: "trail-c38-muttrah",
      code: "C38",
      governorate: { key: "muscat", ar: "محافظة مسقط • مطرح", en: "Muscat • Muttrah" },
      name: { ar: "مسار مطرح – ريام الجبلي الساحلي", en: "Muttrah – Riyam Geotrek (C38)" },
      startName: { ar: "مدخل مسار مطرح القديم (البداية)", en: "Old Muttrah Trailhead (Start)" },
      endName: { ar: "متنزه ريام وإطلالة المبخرة (النهاية)", en: "Riyam Park & Censer Overlook (End)" },
      distance: { ar: "3.8 كم", en: "3.8 km" },
      duration: { ar: "2 ساعة", en: "2 hours" },
      elevation: { ar: "220 متر", en: "220 m" },
      difficulty: "moderate",
      difficultyLabel: { ar: "متوسط", en: "Moderate" },
      color: "#C2592E",
      description: {
        ar: "مسار جبلي تاريخي قديم كان يربط مطرح بمسقط، يوفر إطلالات بحرية بانورامية خلابة على الميناء والقلعة والبحر العربي.",
        en: "Historic mountain footpath connecting Old Muttrah to Riyam with sweeping coastal panoramas over Muscat harbor and forts."
      },
      waypoints: [
        [23.6212, 58.5675],
        [23.6194, 58.5712],
        [23.6186, 58.5756],
        [23.6202, 58.5798],
        [23.6225, 58.5837],
        [23.6248, 58.5872]
      ]
    },
    {
      id: "trail-snake-canyon",
      code: "W8",
      governorate: { key: "batinah", ar: "محافظة جنوب الباطنة • وادي بني عوف", en: "South Al Batinah • Wadi Bani Awf" },
      name: { ar: "مسار ثعبان الوادي (وادي بني عوف)", en: "Snake Canyon Adventure Trail (Wadi Bani Awf)" },
      startName: { ar: "مدخل قرية الزماح (البداية)", en: "Zammah Gorge Entry (Start)" },
      endName: { ar: "مخرج وادي بلاد سيت (النهاية)", en: "Bilad Sayt Canyon Exit (End)" },
      distance: { ar: "6 كم", en: "6 km" },
      duration: { ar: "4 ساعات", en: "4 hours" },
      elevation: { ar: "950 متر", en: "950 m" },
      difficulty: "hard",
      difficultyLabel: { ar: "مغامرة / صعب", en: "Challenging" },
      color: "#DC2626",
      description: {
        ar: "أحد أكثر مسارات المغامرة والتجوال المائي إثارة في عُمان عبر ممرات صخرية متعرجة شاهقة وبرك طبيعية ومنحدرات مائية.",
        en: "One of Oman's most thrilling slot-canyon treks through dramatic winding limestone walls, natural water slides, and emerald pools."
      },
      waypoints: [
        [23.2265, 57.4198],
        [23.2229, 57.4150],
        [23.2194, 57.4106],
        [23.2162, 57.4051],
        [23.2124, 57.4004],
        [23.2089, 57.3960],
        [23.2055, 57.3922]
      ]
    },
    {
      id: "trail-w9-misfat",
      code: "W9",
      governorate: { key: "dakhiliyah", ar: "محافظة الداخلية • الحمراء", en: "Al Dakhiliyah • Al Hamra" },
      name: { ar: "مسار مسفاة العبريين التراثي الجبلي", en: "Misfat Al Abriyeen Mountain Trail (W9)" },
      startName: { ar: "بوابة مسفاة العبريين (البداية)", en: "Misfat Al Abriyeen Gate (Start)" },
      endName: { ar: "مرتفعات حيل الشص (النهاية)", en: "Hail Ash Shas Highlands (End)" },
      distance: { ar: "5.5 كم", en: "5.5 km" },
      duration: { ar: "3 ساعات", en: "3 hours" },
      elevation: { ar: "1,100 متر", en: "1,100 m" },
      difficulty: "moderate",
      difficultyLabel: { ar: "متوسط", en: "Moderate" },
      color: "#B8862D",
      description: {
        ar: "ينطلق من أزقة مسفاة العبريين الطينية وحدائق النخيل والأفلاج الجارية صعوداً عبر الجبال الصخرية إلى قمة حيل الشص.",
        en: "Ascends from the mud-brick alleys and palm terraces of Misfat Al Abriyeen up mountain switchbacks toward Hail Ash Shas."
      },
      waypoints: [
        [23.1411, 57.3135],
        [23.1456, 57.3160],
        [23.1502, 57.3186],
        [23.1554, 57.3208],
        [23.1605, 57.3231],
        [23.1646, 57.3249],
        [23.1682, 57.3264]
      ]
    },
    {
      id: "trail-darbat-samhan",
      code: "D1",
      governorate: { key: "dhofar", ar: "محافظة ظفار • طاقة وجبل سمحان", en: "Dhofar • Taqah & Jebel Samhan" },
      name: { ar: "مسار وادي دربات إلى حافة جبل سمحان", en: "Wadi Darbat to Jebel Samhan Ridge Trail" },
      startName: { ar: "بحيرة وادي دربات (البداية)", en: "Wadi Darbat Lake (Start)" },
      endName: { ar: "إطلالة حافة جبل سمحان (النهاية)", en: "Jebel Samhan Cliff Overlook (End)" },
      distance: { ar: "7.2 كم", en: "7.2 km" },
      duration: { ar: "3.5 ساعات", en: "3.5 hours" },
      elevation: { ar: "780 متر", en: "780 m" },
      difficulty: "moderate",
      difficultyLabel: { ar: "متوسط", en: "Moderate" },
      color: "#15803D",
      description: {
        ar: "مسار خريفي أخضر يمتد من ضفاف بحيرة وادي دربات عبر غابات السدر واللبان صعوداً نحو الإطلالات السحابية على حافة جبل سمحان.",
        en: "Lush monsoon ridge trek climbing from Wadi Darbat lake through frankincense woodlands toward cloud-draped Jebel Samhan overlooks."
      },
      waypoints: [
        [17.0985, 54.4518],
        [17.1041, 54.4562],
        [17.1095, 54.4608],
        [17.1149, 54.4655],
        [17.1202, 54.4701],
        [17.1248, 54.4745],
        [17.1292, 54.4786]
      ]
    },
    {
      id: "trail-athum-tobruk",
      code: "D4",
      governorate: { key: "dhofar", ar: "محافظة ظفار • صلالة", en: "Dhofar • Salalah" },
      name: { ar: "مسار عين أثوم – عين طبراق الجبلي", en: "Ain Athum – Ain Tobruk Monsoon Trail" },
      startName: { ar: "شلال وعين أثوم (البداية)", en: "Ain Athum Springs (Start)" },
      endName: { ar: "عين طبراق (النهاية)", en: "Ain Tobruk Oasis (End)" },
      distance: { ar: "6.4 كم", en: "6.4 km" },
      duration: { ar: "3 ساعات", en: "3 hours" },
      elevation: { ar: "460 متر", en: "460 m" },
      difficulty: "easy",
      difficultyLabel: { ar: "سهل – متوسط", en: "Easy – Moderate" },
      color: "#059669",
      description: {
        ar: "مسار طبيعي بديع يصل بين اثنتين من أجمل عيون ظفار وسط المروج الخضراء والضباب الخريفي المنعش.",
        en: "Scenic nature trail linking two of Dhofar's loveliest natural springs through emerald pastures and cool Khareef mist."
      },
      waypoints: [
        [17.1180, 54.3652],
        [17.1156, 54.3578],
        [17.1128, 54.3504],
        [17.1095, 54.3432],
        [17.1061, 54.3360],
        [17.1034, 54.3306],
        [17.1012, 54.3260]
      ]
    },
    {
      id: "trail-jebel-harim",
      code: "M2",
      governorate: { key: "musandam", ar: "محافظة مسندم • خصب", en: "Musandam • Khasab" },
      name: { ar: "مسار قمة جبل حارم والأحافير", en: "Jebel Harim Fossil & Summit Trail" },
      startName: { ar: "هضبة الساي (البداية)", en: "Sayh Plateau (Start)" },
      endName: { ar: "إطلالة قمة جبل حارم (النهاية)", en: "Jebel Harim Overlook (End)" },
      distance: { ar: "5.8 كم", en: "5.8 km" },
      duration: { ar: "3 ساعات", en: "3 hours" },
      elevation: { ar: "2,087 متر", en: "2,087 m" },
      difficulty: "hard",
      difficultyLabel: { ar: "متوسط – صعب", en: "Moderate – Hard" },
      color: "#9333EA",
      description: {
        ar: "أعلى مسار جبلي في شبه جزيرة مسندم، يمر بأحافير بحرية عمرها ملايين السنين ويكشف مضايق خور النجد ومضيق هرمز.",
        en: "Musandam's highest mountain trek passing ancient marine fossil beds with sweeping views of fjord inlets and the Strait of Hormuz."
      },
      waypoints: [
        [25.9845, 56.2248],
        [25.9830, 56.2306],
        [25.9814, 56.2368],
        [25.9795, 56.2429],
        [25.9778, 56.2485],
        [25.9760, 56.2536],
        [25.9742, 56.2584]
      ]
    },
    {
      id: "trail-tiwi-mibam",
      code: "E15",
      governorate: { key: "sharqiyah", ar: "محافظة جنوب الشرقية • وادي طيوي", en: "South Al Sharqiyah • Wadi Tiwi" },
      name: { ar: "مسار وادي طيوي إلى شلال ميبام", en: "Wadi Tiwi to Mibam Waterfall Trail" },
      startName: { ar: "بداية مسار وادي طيوي (البداية)", en: "Wadi Tiwi Trailhead (Start)" },
      endName: { ar: "قرية وشلال ميبام (النهاية)", en: "Mibam Village & Waterfall (End)" },
      distance: { ar: "8.5 كم", en: "8.5 km" },
      duration: { ar: "4 ساعات", en: "4 hours" },
      elevation: { ar: "540 متر", en: "540 m" },
      difficulty: "hard",
      difficultyLabel: { ar: "متوسط – صعب", en: "Moderate – Hard" },
      color: "#EA580C",
      description: {
        ar: "مسار ممتد بين القرى الجبلية التسع وبساتين المانجو والموز داخل وادي طيوي حتى الوصول إلى شلال ميبام والبرك الصخرية الزمردية.",
        en: "Extended canyon hike weaving through traditional oasis villages and mango groves deep inside Wadi Tiwi to Mibam waterfall."
      },
      waypoints: [
        [22.8204, 59.2578],
        [22.8135, 59.2470],
        [22.8062, 59.2365],
        [22.7988, 59.2258],
        [22.7912, 59.2145],
        [22.7836, 59.2038],
        [22.7765, 59.1932]
      ]
    }
  ]

};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = omanCycleData;
}

