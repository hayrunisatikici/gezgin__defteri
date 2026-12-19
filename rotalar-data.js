const SEHIRLER_DATA = [
  {
    id: "istanbul",
    ad: "İstanbul",
    bolge: "Marmara",
    kategori: "tarihi",
    sure: "4 - 5 Gün",
    foto: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=1200&q=85",
    tarih: "Üç büyük imparatorluğa (Roma, Bizans, Osmanlı) başkentlik yapmış İstanbul; iki kıtayı birbirine bağlayan eşsiz konumu, sarayları, camileri, kiliseleri ve canlı çarşılarıyla dünyanın en köklü kültür merkezlerinden biridir.",
    yemekler: ["Balık Ekmek (Eminönü)", "Sultanahmet Köftesi", "Ortaköy Kumpiri", "Islak Hamburger", "Süleymaniye Kuru Fasulyesi"],
    yerler: [
      "Sultanahmet Camii",
      "Ayasofya-i Kebir Cami-i Şerifi",
      "Yerebatan Sarnıcı",
      "Topkapı Sarayı Müzesi",
      "Kapalı Çarşı",
      "Süleymaniye Camii",
      "Galata Kulesi",
      "Kız Kulesi",
      "Rum Ortodoks Aya Fokas Kilisesi",
      "Surp Krikor Lusavoriç Ermeni Apostolik Kilisesi",
      "Dolmabahçe Sarayı",
      "Yıldız Sarayı",
      "Büyük Mecidiye Camii",
      "Çırağan Sarayı",
      "Beylerbeyi Sarayı",
      "Küçüksu Kasrı"
    ]
  },
  {
    id: "ankara",
    ad: "Ankara",
    bolge: "İç Anadolu",
    kategori: "tarihi",
    sure: "2 - 3 Gün",
    foto: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=1200&q=85",
    tarih: "Kurtuluş Savaşı'nın kalbi ve Türkiye Cumhuriyeti'nin başkenti olan Ankara, Friglerden Romalılara, Selçuklulardan modern Cumhuriyet mimarisine kadar uzanan zengin bir mirasa ev sahipliği yapar.",
    yemekler: ["Ankara Tavası", "Beypazarı Kurusu", "Çubuk Turşusu", "Aspava (SSK Dürüm)", "Öllüğün Körü"],
    yerler: [
      "Anıtkabir",
      "Kurtuluş Savaşı Müzesi (I. TBMM)",
      "Cumhuriyet Müzesi (II. TBMM)",
      "Anadolu Medeniyetleri Müzesi",
      "Ankara Kalesi",
      "Hamamönü",
      "Etnografya Müzesi",
      "CerModern ve CSO Ada Ankara",
      "Kuğulu Park",
      "Tunalı Hilmi Caddesi",
      "Seğmenler Parkı ve Atakule",
      "Kızılay Yön Tabelası"
    ]
  },
  {
    id: "bursa",
    ad: "Bursa",
    bolge: "Marmara",
    kategori: "gastronomi",
    sure: "2 - 3 Gün",
    foto: "https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?w=1200&q=85",
    tarih: "Osmanlı Devleti'nin ilk başkenti olan Yeşil Bursa, İpek Yolu'nun önemli hanları, UNESCO mirası Cumalıkızık köyü, şifalı kaplıcaları ve Uludağ'ın görkemli doğasıyla büyüler.",
    yemekler: ["İskender Kebap", "İnegöl Köfte", "Kestane Şekeri", "Cantık", "Pideli Köfte"],
    yerler: [
      "Bursa Ulu Camii",
      "Koza Han",
      "Tarihi Kapalı Çarşı",
      "Tophane",
      "Tarihi Irgandı Köprüsü ve Yeşil Külliyesi",
      "Cumalıkızık Köyü",
      "Uludağ",
      "Muradiye Külliyesi ve Gölyazı",
      "Mudanya ve Tirilye (Zeytinbağı)",
      "Dereköy Kilisesi",
      "Oylat Mağarası",
      "Saitabat (Saidebat) Şelalesi"
    ]
  },
  {
    id: "edirne",
    ad: "Edirne",
    bolge: "Marmara",
    kategori: "tarihi",
    sure: "1 - 2 Gün",
    foto: "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?w=1200&q=85",
    tarih: "Osmanlı'ya 92 yıl başkentlik yapmış olan Edirne, Mimar Sinan'ın 'ustalık eserim' dediği Selimiye Camii, tarihi köprüleri ve Meriç Nehri kıyısındaki huzurlu atmosferiyle öne çıkar.",
    yemekler: ["Edirne Tava Ciğeri", "Badem Ezmesi", "Kavala Kurabiyesi", "Elbasan Tava", "Zerde"],
    yerler: [
      "Selimiye Camii ve Külliyesi",
      "Eski Camii (Ulu Camii) ve Bedesten Çarşısı",
      "Üç Şerefeli Camii",
      "Saatli Medrese",
      "II. Bayezid Külliyesi Sağlık Müzesi",
      "Tarihi Meriç Köprüsü",
      "Karaağaç Mahallesi, Tarihi Tren Garı ve Lozan Anıtı"
    ]
  },
  {
    id: "erzurum",
    ad: "Erzurum",
    bolge: "Doğu Anadolu",
    kategori: "doga",
    sure: "2 - 3 Gün",
    foto: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=85",
    tarih: "Anadolu'nun yüksek çatısı Erzurum, Selçuklu medreseleri, Milli Mücadele'nin dönüm noktası Kongre Binası ve dünyaca ünlü Palandöken kayak merkeziyle dört mevsim etkileyicidir.",
    yemekler: ["Cağ Kebabı", "Kadayıf Dolması", "Ayran Aşı Çorbası", "Lor Dolması", "Çiriş Yemeği"],
    yerler: [
      "Çifte Minareli Medrese",
      "Ulu Camii",
      "Erzurum Kalesi",
      "Saat Kulesi",
      "Yakutiye Medresesi ve Lala Mustafa Paşa Camii",
      "Taşhan (Rüstem Paşa Kervansarayı) ve Tarihi Erzurum Evleri",
      "Erzurum Kongre Binası (Atatürk Evi Müzesi)",
      "Palandöken Kayak Merkezi ve Ejder3200",
      "Tortum Şelalesi ve Tortum Gölü",
      "Narman Peribacaları (Kırmızı Periler Diyarı)"
    ]
  },
  {
    id: "batman",
    ad: "Batman",
    bolge: "Güneydoğu Anadolu",
    kategori: "tarihi",
    sure: "2 Gün",
    foto: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=1200&q=85",
    tarih: "Dicle Nehri kıyısında 12 bin yıllık geçmişe sahip Hasankeyf, Artuklu mimarisinin zirvesi Malabadi Köprüsü ve kadim manastırlarıyla Batman tam bir tarih hazinesidir.",
    yemekler: ["Perde Pilavı", "Şam Böreği", "Bumbar Dolması", "Kitel", "Aykut"],
    yerler: [
      "Batman Müzesi ve Müzepark",
      "Hasankeyf Antik Kenti",
      "Yeni Kültürel Park Alanı",
      "Mor Gabriel (Deyrulumur) ve Mor Kiryakus Manastırı",
      "Tarihi Malabadi Köprüsü",
      "Kozluk (Hazzo) Kalesi ve Mereto Dağı Etekleri",
      "Zeynelbey Türbesi",
      "Malabadi Köprüsü"
    ]
  },
  {
    id: "elazig",
    ad: "Elazığ",
    bolge: "Doğu Anadolu",
    kategori: "doga",
    sure: "2 Gün",
    foto: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=85",
    tarih: "Antik Harput Kalesi'nden Hazar Gölü'ne uzanan Elazığ, 'Gakgoşlar diyarı' olarak köklü bir müzik, folklor ve Anadolu mutfak geleneğini yaşatır.",
    yemekler: ["Harput Köftesi", "Palu Tava", "İçli Köfte", "Orcik (Cevizli Sucuk)", "Lobik Çorbası"],
    yerler: [
      "Harput Kalesi (Süt Kalesi)",
      "Meryem Ana Kilisesi ve Arap Baba Türbesi",
      "Harput Ulu Camii ve Şefik Gül Kültür Evi",
      "Keban Barajı ve Çırçır Şelalesi",
      "Hazar Gölü ve Batık Şehir",
      "Hazarbaba Kayak Merkezi",
      "Palu Kalesi, Tarihi Palu Köprüsü ve Kilise Kalıntıları",
      "Karaleylek Kanyonu"
    ]
  },
  {
    id: "izmir",
    ad: "İzmir",
    bolge: "Ege",
    kategori: "doga",
    sure: "3 - 4 Gün",
    foto: "https://images.unsplash.com/photo-1565967511849-76a60a516170?w=1200&q=85",
    tarih: "Ege'nin incisi İzmir; 8500 yıllık tarihi, Efes Antik Kenti, Kemeraltı'nın canlı sokakları, Şirince'nin taş evleri ve Alaçatı rüzgârıyla özgür bir seyahat ruhu sunar.",
    yemekler: ["Boyoz & Haşlanmış Yumurta", "İzmir Kumrusu", "İzmir Bombası", "Gevrek", "Söğüş"],
    yerler: [
      "Konak Meydanı ve İzmir Saat Kulesi",
      "Tarihi Kemeraltı Çarşısı ve Kızlarağası Hanı",
      "Tarihi Asansör ve Dario Moreno Sokağı",
      "Kordonboyu ve Alsancak Sokakları",
      "Efes Antik Kenti ve Meryem Ana Evi",
      "Şirince Köyü",
      "Urla Sanat Sokağı ve Bağ Yolu",
      "Alaçatı ve Çeşme Kalesi",
      "Meryem Ana Kilisesi"
    ]
  },
  {
    id: "trabzon",
    ad: "Trabzon",
    bolge: "Karadeniz",
    kategori: "doga",
    sure: "3 Gün",
    foto: "https://images.unsplash.com/photo-1589561454226-796a8aa89b05?w=1200&q=85",
    tarih: "Doğu Karadeniz'in başkenti Trabzon; sarp kayalıklara kurulu Sümela Manastırı, sisli yaylaları, gölleri ve eşsiz çay bahçeleriyle yeşil ile mavinin buluşma noktasıdır.",
    yemekler: ["Akçaabat Köftesi", "Kuymak (Mıhlama)", "Hamsi Tava", "Hamsiköy Sütlacı", "Laz Böreği"],
    yerler: [
      "Atatürk Köşkü (Soğuksu)",
      "Trabzon Ayasofya Camii (Müzesi)",
      "Boztepe ve Kızlar Manastırı",
      "Sümela Manastırı (Altındere Vadisi)",
      "Sürmene Çay Fabrikaları ve Memiş Ağa Konağı",
      "Uzungöl ve Seyir Terası",
      "Hamsiköy ve Vazelon / Kuştul Manastırları",
      "Çal Mağarası ve Sera Gölü",
      "Hıdırnebi Yaylası ve Akçaabat Orta Mahalle"
    ]
  },
  {
    id: "mardin",
    ad: "Mardin",
    bolge: "Güneydoğu Anadolu",
    kategori: "tarihi",
    sure: "2 - 3 Gün",
    foto: "https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=85",
    tarih: "Mezopotamya ovasına bakan sarı kalker taşından evleri, dar abbaraları, farklı din ve kültürlerin bir arada yaşadığı hoşgörü dokusuyla Mardin yaşayan bir açık hava müzesidir.",
    yemekler: ["Kaburga Dolması", "Sembusek", "Mardin Usulü İçli Köfte (İrok)", "Kibe Mumbar", "Mavi Badem Şekeri"],
    yerler: [
      "Zinciriye Medresesi (Sultan İsa Medresesi)",
      "Mardin Ulu Camii ve Tarihi Bakırcılar Çarşısı",
      "Mardin Müzesi ve Sakıp Sabancı Mardin Kent Müzesi",
      "Kasımiye Medresesi",
      "Deyrulzafaran Manastırı",
      "Dara Antik Kenti (Mezopotamya’nın Efes’i)",
      "Midyat Konuk Evi (Devlet Konukevi) ve Telkâri Çarşısı"
    ]
  },
  {
    id: "antalya",
    ad: "Antalya",
    bolge: "Akdeniz",
    kategori: "doga",
    sure: "3 - 4 Gün",
    foto: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85",
    tarih: "Turkuaz kıyıları, antik Likya ve Pamfilya kentleri, şelaleleri ve tarihi Kaleiçi sokaklarıyla Antalya, Akdeniz'in en gözde tarih ve doğa rotasıdır.",
    yemekler: ["Tahinli Antalya Piyazı", "Şiş Köfte", "Hülüklü Çorba", "Kabak Tatlısı (Tahinli-Cevizli)", "Turunç Reçeli"],
    yerler: [
      "Hadrian Kapısı (Üçkapılar)",
      "Kesik Minare (Korkut Camii) ve Hıdırlık Kulesi",
      "Tarihi Kaleiçi Yat Limanı ve Yivli Minare",
      "Aşağı Düden Şelalesi (Karpuzkaldıran) ve Yukarı Düden",
      "Perge Antik Kenti",
      "Aspendos Antik Tiyatrosu",
      "Antalya Müzesi, Konyaaltı Sahili ve Tünektepe"
    ]
  },
  {
    id: "nevsehir",
    ad: "Nevşehir",
    bolge: "İç Anadolu",
    kategori: "doga",
    sure: "2 - 3 Gün",
    foto: "https://images.unsplash.com/photo-1641128324972-af3212f0f6bd?w=1200&q=85",
    tarih: "Kapadokya'nın kalbi Nevşehir; milyonlarca yıl önce oluşan peribacaları, kayalara oyulmuş erken Hristiyanlık kiliseleri, yeraltı şehirleri ve gün doğumu balon turlarıyla masalsı bir diyardır.",
    yemekler: ["Testi Kebabı", "Düğü Çorbası", "Ağpakla", "Kuru Kaymak", "Soğanlama"],
    yerler: [
      "Uçhisar Kalesi ve Güvercinlik Vadisi",
      "Göreme Açık Hava Müzesi ve Aşk Vadisi",
      "Paşabağ (Rahipler Vadisi) ve Devrent (Hayal) Vadisi",
      "Avanos Çömlek Atölyeleri ve Sallanan Köprü",
      "Ürgüp, Asmalı Konak ve Üç Güzeller",
      "Kaymaklı veya Derinkuyu Yeraltı Şehri",
      "Kızılçukur Vadisi (Gün Batımı Noktası)",
      "Kapadokya"
    ]
  },
  {
    id: "gaziantep",
    ad: "Gaziantep",
    bolge: "Güneydoğu Anadolu",
    kategori: "gastronomi",
    sure: "2 Gün",
    foto: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1200&q=85",
    tarih: "UNESCO Yaratıcı Şehirler Ağı'nda gastronomi dalında yer alan Gaziantep, dünyanın en büyük mozaik müzelerinden Zeugma'ya ve tarihi İpek Yolu hanlarına ev sahipliği yapar.",
    yemekler: ["Beyran Çorbası", "Fıstıklı Baklava", "Katmer", "Küşleme", "Ali Nazik", "Menengiç Kahvesi"],
    yerler: [
      "Zeugma Mozaik Müzesi",
      "Gaziantep Kalesi ve Tarihi Naib Hamamı",
      "Tarihi Bakırcılar Çarşısı, Elmacı Pazarı ve Zincirli Bedesten",
      "Tahmis Kahvesi ve Tarihi Bey Mahallesi",
      "Rumkale ve Halfeti Tekne Turu"
    ]
  },
  {
    id: "mugla",
    ad: "Muğla",
    bolge: "Ege",
    kategori: "doga",
    sure: "4 - 5 Gün",
    foto: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1200&q=85",
    tarih: "Ege ve Akdeniz'in buluştuğu Muğla; Ölüdeniz lagünü, Karya ve Likya antik kentleri, Azmak Nehri'nin buz gibi suları ve Bodrum Kalesi ile benzersiz bir kıyı rotasıdır.",
    yemekler: ["Çökertme Kebabı", "Bodrum Mandalin Tatlısı", "Kabak Çiçeği Dolması", "Döşeme Böreği", "Ekşili Köfte"],
    yerler: [
      "Akyaka ve Azmak Nehri",
      "Dalyan, Kaunos Antik Kenti ve İztuzu Plajı",
      "Kayaköy (Hayalet Şehir) ve Ölüdeniz",
      "Saklıkent Kanyonu ve Tlos Antik Kenti",
      "Bodrum Kalesi, Sualtı Arkeoloji Müzesi ve Antik Tiyatro"
    ]
  },
  {
    id: "diyarbakir",
    ad: "Diyarbakır",
    bolge: "Güneydoğu Anadolu",
    kategori: "tarihi",
    sure: "2 - 3 Gün",
    foto: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=1200&q=85",
    tarih: "UNESCO Dünya Mirası Diyarbakır Surları ve Hevsel Bahçeleri ile Dicle Nehri kıyısında kurulu bu kadim kent; binlerce yıllık bazalt taşlı cami, han ve kiliseleriyle büyüler.",
    yemekler: ["Diyarbakır Ciğer Kebabı", "Kaburga Dolması", "Meftune", "Burma Kadayıf", "Nardanaşı"],
    yerler: [
      "Hasan Paşa Hanı ve Diyarbakır Ulu Camii",
      "Dört Ayaklı Minare (Şeyh Mutahhar Camii)",
      "Sülüklü Han",
      "Surp Giragos Ermeni Kilisesi",
      "Meryem Ana Süryani Kadim Kilisesi",
      "İçkale Müze Kompleksi",
      "Saint George Kilisesi",
      "Keçi Burcu, Diyarbakır Surları ve Hevsel Bahçeleri",
      "On Gözlü Köprü (Dicle Köprüsü) ve Gazi Köşkü",
      "Zerzevan Kalesi",
      "Eğil Peygamber Kabirleri & Kral Mezarları"
    ]
  }
];
