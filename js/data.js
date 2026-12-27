/* Names, places, gotras, festival rules. */
(function (G) {
  function L(ne, en) { return { ne: ne.split("|"), en: en.split("|") }; }
  var N = {
    bsMonth: L("बैशाख|जेठ|असार|श्रावण|भाद्र|आश्विन|कार्तिक|मंसिर|पौष|माघ|फाल्गुन|चैत्र", "Baisakh|Jestha|Asar|Shrawan|Bhadra|Ashwin|Kartik|Mangsir|Poush|Magh|Falgun|Chaitra"),
    adMonth: L("जनवरी|फेब्रुअरी|मार्च|अप्रिल|मे|जुन|जुलाई|अगस्ट|सेप्टेम्बर|अक्टोबर|नोभेम्बर|डिसेम्बर", "January|February|March|April|May|June|July|August|September|October|November|December"),
    day: L("आइतबार|सोमबार|मंगलबार|बुधबार|बिहीबार|शुक्रबार|शनिबार", "Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday"),
    dayS: L("आइत|सोम|मंगल|बुध|बिहि|शुक्र|शनि", "Sun|Mon|Tue|Wed|Thu|Fri|Sat"),
    tithi: L("प्रतिपदा|द्वितीया|तृतीया|चतुर्थी|पञ्चमी|षष्ठी|सप्तमी|अष्टमी|नवमी|दशमी|एकादशी|द्वादशी|त्रयोदशी|चतुर्दशी|पूर्णिमा", "Pratipada|Dwitiya|Tritiya|Chaturthi|Panchami|Shashthi|Saptami|Ashtami|Navami|Dashami|Ekadashi|Dwadashi|Trayodashi|Chaturdashi|Purnima"),
    nak: L("अश्विनी|भरणी|कृत्तिका|रोहिणी|मृगशिरा|आर्द्रा|पुनर्वसु|पुष्य|आश्लेषा|मघा|पूर्वफाल्गुनी|उत्तरफाल्गुनी|हस्त|चित्रा|स्वाती|विशाखा|अनुराधा|ज्येष्ठा|मूल|पूर्वाषाढा|उत्तराषाढा|श्रवण|धनिष्ठा|शतभिषा|पूर्वभाद्रपदा|उत्तरभाद्रपदा|रेवती",
      "Ashwini|Bharani|Krittika|Rohini|Mrigashira|Ardra|Punarvasu|Pushya|Ashlesha|Magha|Purva Phalguni|Uttara Phalguni|Hasta|Chitra|Swati|Vishakha|Anuradha|Jyeshtha|Mula|Purva Ashadha|Uttara Ashadha|Shravana|Dhanishta|Shatabhisha|Purva Bhadrapada|Uttara Bhadrapada|Revati"),
    yoga: L("विष्कम्भ|प्रीति|आयुष्मान्|सौभाग्य|शोभन|अतिगण्ड|सुकर्मा|धृति|शूल|गण्ड|वृद्धि|ध्रुव|व्याघात|हर्षण|वज्र|सिद्धि|व्यतीपात|वरीयान्|परिघ|शिव|सिद्ध|साध्य|शुभ|शुक्ल|ब्रह्म|ऐन्द्र|वैधृति",
      "Vishkambha|Priti|Ayushman|Saubhagya|Shobhana|Atiganda|Sukarma|Dhriti|Shula|Ganda|Vriddhi|Dhruva|Vyaghata|Harshana|Vajra|Siddhi|Vyatipata|Variyan|Parigha|Shiva|Siddha|Sadhya|Shubha|Shukla|Brahma|Indra|Vaidhriti"),
    karanaMov: L("बव|बालव|कौलव|तैतिल|गर|वणिज|विष्टि", "Bava|Balava|Kaulava|Taitila|Gara|Vanija|Vishti"),
    karanaFix: L("शकुनि|चतुष्पाद|नाग|किंस्तुघ्न", "Shakuni|Chatushpada|Naga|Kimstughna"),
    rashi: L("मेष|वृष|मिथुन|कर्क|सिंह|कन्या|तुला|वृश्चिक|धनु|मकर|कुम्भ|मीन", "Mesha (Aries)|Vrishabha (Taurus)|Mithuna (Gemini)|Karka (Cancer)|Simha (Leo)|Kanya (Virgo)|Tula (Libra)|Vrischika (Scorpio)|Dhanu (Sagittarius)|Makara (Capricorn)|Kumbha (Aquarius)|Meena (Pisces)"),
    lunar: L("चैत्र|वैशाख|जेष्ठ|आषाढ|श्रावण|भाद्रपद|आश्विन|कार्तिक|मार्गशीर्ष|पौष|माघ|फाल्गुन", "Chaitra|Vaishakha|Jyeshtha|Ashadha|Shravana|Bhadrapada|Ashvina|Kartika|Margashirsha|Pausha|Magha|Phalguna"),
    hijri: L("मुहर्रम|सफर|रबिउल अव्वल|रबिउल आखिर|जमादिउल अव्वल|जमादिउल आखिर|रजब|शाबान|रमजान|शव्वाल|जिलकद|जिलहज", "Muharram|Safar|Rabi al-awwal|Rabi al-thani|Jumada al-awwal|Jumada al-thani|Rajab|Sha'ban|Ramadan|Shawwal|Dhu al-Qi'dah|Dhu al-Hijjah"),
    ns: L("कछला|थिंला|पोहेला|सिल्ला|चिल्ला|चौला|बछला|तछला|दिल्ला|गुँला|ञला|कौला", "Kachhala|Thinla|Pohela|Sillaa|Chilla|Chaula|Bachhala|Tachhala|Dilla|Gunla|Yenla|Kaula")
  };

  // Festival rules (amanta lunar month idx 0=Chaitra.., tithi idx 0-14 shukla, 15-29 krishna, ref time).
  // ref: sr = sunrise, ni = night (~22:00), md = midnight, ev = evening. h = public holiday.
  var FEST = [
    { m: 10, t: 28, r: "ni", h: 1, ne: "महाशिवरात्री", en: "Maha Shivaratri" },
    { m: 11, t: 13, r: "sr", h: 1, ne: "फागु पूर्णिमा (पहाडी जिल्ला)", en: "Fagu Purnima (Hills)" },
    { m: 11, t: 14, r: "sr", h: 1, ne: "फागु पूर्णिमा (तराई होली)", en: "Fagu Purnima (Terai Holi)" },
    { m: 11, t: 0, r: "sr", h: 1, ne: "ग्याल्पो ल्होसार", en: "Gyalpo Lhosar" },
    { m: 11, t: 28, r: "sr", h: 1, ne: "घोडेजात्रा", en: "Ghode Jatra" },
    { m: 0, t: 7, r: "sr", h: 1, ne: "चैते दशैँ", en: "Chaite Dashain" },
    { m: 0, t: 8, r: "sr", h: 1, ne: "रामनवमी", en: "Ram Nawami" },
    { m: 1, t: 14, r: "sr", h: 1, ne: "बुद्ध जयन्ती", en: "Buddha Jayanti" },
    { m: 4, t: 4, r: "sr", h: 0, ne: "नाग पञ्चमी", en: "Nag Panchami" },
    { m: 4, t: 14, r: "sr", h: 1, ne: "जनै पूर्णिमा / रक्षाबन्धन", en: "Janai Purnima / Raksha Bandhan" },
    { m: 4, t: 15, r: "sr", h: 1, ne: "गाईजात्रा", en: "Gai Jatra" },
    { m: 4, t: 22, r: "md", fb: 1, h: 1, ne: "कृष्ण जन्माष्टमी", en: "Krishna Janmashtami" },
    { m: 5, t: 2, r: "sr", h: 1, ne: "हरितालिका तीज", en: "Haritalika Teej" },
    { m: 5, t: 3, r: "sr", h: 0, ne: "गणेश चतुर्थी", en: "Ganesh Chaturthi" },
    { m: 6, t: 0, r: "sr", h: 1, ne: "घटस्थापना", en: "Ghatasthapana (Dashain begins)" },
    { m: 6, t: 6, r: "sr", h: 1, ne: "फूलपाती", en: "Fulpati" },
    { m: 6, t: 7, r: "sr", h: 1, ne: "महाअष्टमी", en: "Maha Ashtami" },
    { m: 6, t: 8, r: "sr", h: 1, ne: "महानवमी", en: "Maha Navami" },
    { m: 6, t: 9, r: "sr", h: 1, ne: "विजया दशमी", en: "Bijaya Dashami" },
    { m: 6, t: 27, r: "sr", h: 0, ne: "काग तिहार", en: "Kaag Tihar" },
    { m: 6, t: 28, r: "sr", h: 1, ne: "कुकुर तिहार", en: "Kukur Tihar" },
    { m: 6, t: 29, r: "ev", h: 1, ne: "लक्ष्मी पूजा", en: "Laxmi Puja" },
    { m: 7, t: 0, r: "sr", h: 1, ne: "गोवर्धन पूजा / म्ह पूजा", en: "Govardhan / Mha Puja" },
    { m: 7, t: 1, r: "sr", h: 1, ne: "भाइटीका", en: "Bhai Tika" },
    { m: 7, t: 5, r: "sr", h: 1, ne: "छठ", en: "Chhath" },
    { m: 10, t: 0, r: "sr", h: 1, ne: "सोनाम ल्होसार", en: "Sonam Lhosar" },
    { m: 10, t: 4, r: "sr", h: 1, ne: "वसन्त पञ्चमी / सरस्वती पूजा", en: "Basanta Panchami / Saraswati Puja" }
  ];
  // Fixed BS-date holidays [month, day]
  var BS_FIXED = [
    [1, 1, "नयाँ वर्ष", "Nepali New Year", 1], [2, 15, "गणतन्त्र दिवस", "Republic Day", 1], [6, 3, "संविधान दिवस", "Constitution Day", 1],
    [9, 15, "तमु ल्होसार", "Tamu Lhosar", 1], [9, 27, "पृथ्वी जयन्ती / राष्ट्रिय एकता दिवस", "Prithvi Jayanti / National Unity Day", 1],
    [10, 1, "माघे सङ्क्रान्ति", "Maghe Sankranti", 1], [10, 16, "शहीद दिवस", "Martyrs' Day", 1], [11, 7, "प्रजातन्त्र दिवस", "Democracy Day", 1]
  ];
  // Fixed AD-date holidays [month, day]
  var AD_FIXED = [[5, 1, "अन्तर्राष्ट्रिय श्रमिक दिवस", "International Labour Day", 1], [3, 8, "अन्तर्राष्ट्रिय महिला दिवस", "International Women's Day", 0], [12, 25, "क्रिसमस", "Christmas", 1]];

  G.NAMES = N; G.FEST = FEST; G.BS_FIXED = BS_FIXED; G.AD_FIXED = AD_FIXED;
})(typeof window !== "undefined" ? window : globalThis);
