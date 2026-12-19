// =========================================================
// 1. TÜM SAYFALARDA GARANTİLİ KOYU TEMA & HAMBURGER ÇİZGİSİ
// =========================================================
(function () {
  // Önbellekten etkilenmeyen global koyu tema CSS'ini her sayfaya otomatik ekle
  if (!document.getElementById("global-dark-style")) {
    var st = document.createElement("style");
    st.id = "global-dark-style";
    st.textContent = [
      "body.dark-theme { background: #0d1520 !important; color: #eef3f7 !important; }",
      "body.dark-theme header nav.navbar { background-color: #111b29 !important; border-bottom: 2px solid rgba(94,163,196,0.25) !important; }",
      "body.dark-theme .card, body.dark-theme .gezi-card, body.dark-theme .stat-box, body.dark-theme .modal-content, body.dark-theme .dropdown-menu { background-color: #152130 !important; color: #eef3f7 !important; border: 1px solid rgba(94,163,196,0.22) !important; }",
      "body.dark-theme h1, body.dark-theme h2, body.dark-theme h3, body.dark-theme h4, body.dark-theme h5, body.dark-theme h6, body.dark-theme label, body.dark-theme li, body.dark-theme .nav-link, body.dark-theme .dropdown-item, body.dark-theme .brand-title { color: #eef3f7 !important; }",
      "body.dark-theme .nav-link:hover, body.dark-theme .nav-item.active .nav-link { background-color: #1d2d40 !important; color: #5ea3c4 !important; }",
      "body.dark-theme .dropdown-item:hover { background-color: #2c7a7b !important; color: #ffffff !important; }",
      "body.dark-theme .text-muted, body.dark-theme .brand-subtitle { color: #a6b7c9 !important; }",
      "body.dark-theme .social-section { background-color: #152130 !important; border-color: rgba(94,163,196,0.22) !important; }",
      "body.dark-theme .form-control { background-color: #0d1520 !important; color: #eef3f7 !important; border-color: rgba(94,163,196,0.35) !important; }",
      "body.dark-theme #theme-toggle-btn { background-color: #1d2d40 !important; color: #5ea3c4 !important; border-color: #5ea3c4 !important; }",
      "body.dark-theme .navbar-toggler { border-color: #5ea3c4 !important; color: #5ea3c4 !important; background-color: #1d2d40 !important; }",
      "body.dark-theme .btn-outline-warning { background-color: #152130 !important; color: #5ea3c4 !important; border-color: #5ea3c4 !important; }"
    ].join("\n");
    document.head.appendChild(st);
  }

  function temaUygula(koyuMu) {
    if (!document.body) return;
    document.body.classList.toggle("dark-theme", koyuMu);
    var btn = document.getElementById("theme-toggle-btn");
    if (btn) {
      btn.innerHTML = koyuMu
        ? '<i class="fa-solid fa-sun mr-1"></i> Açık Tema'
        : '<i class="fa-solid fa-moon mr-1"></i> Koyu Tema';
    }
  }

  window.temaDegistir = function () {
    var yeniKoyu = !document.body.classList.contains("dark-theme");
    try { localStorage.setItem("gezginTheme", yeniKoyu ? "dark" : "light"); } catch (e) {}
    temaUygula(yeniKoyu);
  };

  // Başka sekmede tema değişirse bu sekmeyi de anında güncelle
  window.addEventListener("storage", function (e) {
    if (e.key === "gezginTheme") {
      temaUygula(e.newValue === "dark");
    }
  });

  // Sayfa açılır açılmaz kayıtlı temayı uygula
  document.addEventListener("DOMContentLoaded", function () {
    var kayitli = null;
    try { kayitli = localStorage.getItem("gezginTheme"); } catch (e) {}
    temaUygula(kayitli === "dark");

    var btn = document.getElementById("theme-toggle-btn");
    if (btn) btn.setAttribute("onclick", "window.temaDegistir()");

    // Hamburger çizgisi eksikse otomatik ekle
    document.querySelectorAll(".navbar-toggler").forEach(function (toggler) {
      if (!toggler.querySelector(".fa-bars")) {
        toggler.innerHTML = '<i class="fa-solid fa-bars fa-lg"></i>';
      }
    });
  });
})();

// =========================================================
// 2. 15 ŞEHİRLİK GEZİ VERİSİ
// =========================================================
const SEHIRLER_DATA = [
  { id: "istanbul", ad: "İstanbul", bolge: "Marmara", kategori: "tarihi", sure: "4 - 5 Gün", foto: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=1000&q=80", tarih: "Roma, Bizans ve Osmanlı'ya başkentlik yapmış İstanbul; iki kıtayı bağlayan eşsiz konumu ve anıtsal yapılarıyla dünyanın en köklü kültür merkezlerindendir.", yemekler: ["Balık Ekmek", "Sultanahmet Köftesi", "Ortaköy Kumpiri", "Islak Hamburger", "Süleymaniye Kuru Fasulyesi"], yerler: ["Sultanahmet Camii", "Ayasofya-i Kebir Cami-i Şerifi", "Yerebatan Sarnıcı", "Topkapı Sarayı Müzesi", "Kapalı Çarşı", "Süleymaniye Camii", "Galata Kulesi", "Kız Kulesi", "Rum Ortodoks Aya Fokas Kilisesi", "Surp Krikor Lusavoriç Ermeni Apostolik Kilisesi", "Dolmabahçe Sarayı", "Yıldız Sarayı", "Büyük Mecidiye Camii", "Çırağan Sarayı", "Beylerbeyi Sarayı", "Küçüksu Kasrı"] },
  { id: "ankara", ad: "Ankara", bolge: "İç Anadolu", kategori: "tarihi", sure: "2 - 3 Gün", foto: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=1000&q=80", tarih: "Kurtuluş Savaşı'nın kalbi ve Cumhuriyetimizin başkenti Ankara, köklü müzeleri ve tarihi dokusuyla öne çıkar.", yemekler: ["Ankara Tavası", "Beypazarı Kurusu", "Çubuk Turşusu", "Aspava Dürüm"], yerler: ["Anıtkabir", "Kurtuluş Savaşı Müzesi (I. TBMM)", "Cumhuriyet Müzesi (II. TBMM)", "Anadolu Medeniyetleri Müzesi", "Ankara Kalesi", "Hamamönü", "Etnografya Müzesi", "CerModern ve CSO Ada Ankara", "Kuğulu Park", "Tunalı Hilmi Caddesi", "Seğmenler Parkı ve Atakule", "Kızılay Yön Tabelası"] },
  { id: "bursa", ad: "Bursa", bolge: "Marmara", kategori: "gastronomi", sure: "2 - 3 Gün", foto: "https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?w=1000&q=80", tarih: "Osmanlı'nın ilk başkenti Yeşil Bursa, İpek Yolu hanları, Cumalıkızık köyü ve Uludağ ile büyüler.", yemekler: ["İskender Kebap", "İnegöl Köfte", "Kestane Şekeri", "Cantık", "Pideli Köfte"], yerler: ["Bursa Ulu Camii", "Koza Han", "Tarihi Kapalı Çarşı", "Tophane", "Tarihi Irgandı Köprüsü ve Yeşil Külliyesi", "Cumalıkızık Köyü", "Uludağ", "Muradiye Külliyesi ve Gölyazı", "Mudanya ve Tirilye", "Dereköy Kilisesi", "Oylat Mağarası", "Saitabat Şelalesi"] },
  { id: "edirne", ad: "Edirne", bolge: "Marmara", kategori: "tarihi", sure: "1 - 2 Gün", foto: "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?w=1000&q=80", tarih: "Mimar Sinan'ın ustalık eseri Selimiye Camii ve tarihi Meriç Köprüsü ile huzurlu bir kültür rotasıdır.", yemekler: ["Edirne Tava Ciğeri", "Badem Ezmesi", "Kavala Kurabiyesi", "Zerde"], yerler: ["Selimiye Camii ve Külliyesi", "Eski Camii ve Bedesten Çarşısı", "Üç Şerefeli Camii", "Saatli Medrese", "II. Bayezid Külliyesi Sağlık Müzesi", "Tarihi Meriç Köprüsü", "Karaağaç Mahallesi, Tarihi Tren Garı ve Lozan Anıtı"] },
  { id: "erzurum", ad: "Erzurum", bolge: "Doğu Anadolu", kategori: "doga", sure: "2 - 3 Gün", foto: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1000&q=80", tarih: "Selçuklu medreseleri, Palandöken kayak merkezi ve Narman Peribacaları ile dört mevsim etkileyici bir kenttir.", yemekler: ["Cağ Kebabı", "Kadayıf Dolması", "Ayran Aşı Çorbası", "Lor Dolması"], yerler: ["Çifte Minareli Medrese", "Ulu Camii", "Erzurum Kalesi", "Saat Kulesi", "Yakutiye Medresesi ve Lala Mustafa Paşa Camii", "Taşhan ve Tarihi Erzurum Evleri", "Erzurum Kongre Binası", "Palandöken ve Ejder3200", "Tortum Şelalesi ve Gölü", "Narman Peribacaları"] },
  { id: "batman", ad: "Batman", bolge: "Güneydoğu Anadolu", kategori: "tarihi", sure: "2 Gün", foto: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=1000&q=80", tarih: "Dicle kıyısında 12 bin yıllık geçmişe sahip Hasankeyf ve Malabadi Köprüsü ile tarih hazinesidir.", yemekler: ["Perde Pilavı", "Şam Böreği", "Bumbar Dolması", "Kitel"], yerler: ["Batman Müzesi ve Müzepark", "Hasankeyf Antik Kenti", "Yeni Kültürel Park Alanı", "Mor Gabriel ve Mor Kiryakus Manastırı", "Tarihi Malabadi Köprüsü", "Kozluk Kalesi ve Mereto Dağı", "Zeynelbey Türbesi"] },
  { id: "elazig", ad: "Elazığ", bolge: "Doğu Anadolu", kategori: "doga", sure: "2 Gün", foto: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000&q=80", tarih: "Antik Harput Kalesi'nden Hazar Gölü'ne uzanan köklü bir Anadolu kentidir.", yemekler: ["Harput Köftesi", "Palu Tava", "İçli Köfte", "Orcik"], yerler: ["Harput Kalesi", "Meryem Ana Kilisesi ve Arap Baba Türbesi", "Harput Ulu Camii ve Şefik Gül Kültür Evi", "Keban Barajı ve Çırçır Şelalesi", "Hazar Gölü ve Batık Şehir", "Hazarbaba Kayak Merkezi", "Palu Kalesi ve Tarihi Köprü", "Karaleylek Kanyonu"] },
  { id: "izmir", ad: "İzmir", bolge: "Ege", kategori: "doga", sure: "3 - 4 Gün", foto: "https://images.unsplash.com/photo-1565967511849-76a60a516170?w=1000&q=80", tarih: "Efes Antik Kenti, Kemeraltı sokakları, Şirince ve Alaçatı ile Ege'nin incisi.", yemekler: ["Boyoz", "İzmir Kumrusu", "İzmir Bombası", "Gevrek"], yerler: ["Konak Meydanı ve Saat Kulesi", "Kemeraltı Çarşısı ve Kızlarağası Hanı", "Tarihi Asansör ve Dario Moreno Sokağı", "Kordonboyu ve Alsancak", "Efes Antik Kenti ve Meryem Ana Evi", "Şirince Köyü", "Urla Sanat Sokağı", "Alaçatı ve Çeşme Kalesi", "Meryem Ana Kilisesi"] },
  { id: "trabzon", ad: "Trabzon", bolge: "Karadeniz", kategori: "doga", sure: "3 Gün", foto: "https://images.unsplash.com/photo-1589561454226-796a8aa89b05?w=1000&q=80", tarih: "Sümela Manastırı, sisli yaylaları ve Uzungöl ile yeşille mavinin buluşma noktasıdır.", yemekler: ["Akçaabat Köftesi", "Kuymak", "Hamsi Tava", "Hamsiköy Sütlacı"], yerler: ["Atatürk Köşkü", "Trabzon Ayasofya Camii", "Boztepe ve Kızlar Manastırı", "Sümela Manastırı", "Sürmene Çay Fabrikaları", "Uzungöl", "Hamsiköy ve Vazelon Manastırı", "Çal Mağarası ve Sera Gölü", "Hıdırnebi Yaylası"] },
  { id: "mardin", ad: "Mardin", bolge: "Güneydoğu Anadolu", kategori: "tarihi", sure: "2 - 3 Gün", foto: "https://images.unsplash.com/photo-1548013146-72479768bada?w=1000&q=80", tarih: "Taş konakları, abbaraları ve Mezopotamya manzarasıyla yaşayan bir açık hava müzesidir.", yemekler: ["Kaburga Dolması", "Sembusek", "İrok", "Mavi Badem Şekeri"], yerler: ["Zinciriye Medresesi", "Mardin Ulu Camii ve Bakırcılar Çarşısı", "Mardin Müzesi", "Kasımiye Medresesi", "Deyrulzafaran Manastırı", "Dara Antik Kenti", "Midyat Konuk Evi ve Telkâri Çarşısı"] },
  { id: "antalya", ad: "Antalya", bolge: "Akdeniz", kategori: "doga", sure: "3 - 4 Gün", foto: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1000&q=80", tarih: "Turkuaz kıyıları, antik kentleri ve şelaleleriyle Akdeniz'in en gözde rotasıdır.", yemekler: ["Tahinli Antalya Piyazı", "Şiş Köfte", "Kabak Tatlısı"], yerler: ["Hadrian Kapısı", "Kesik Minare ve Hıdırlık Kulesi", "Kaleiçi Yat Limanı ve Yivli Minare", "Düden Şelaleleri", "Perge Antik Kenti", "Aspendos Antik Tiyatrosu", "Konyaaltı Sahili ve Tünektepe"] },
  { id: "nevsehir", ad: "Nevşehir", bolge: "İç Anadolu", kategori: "doga", sure: "2 - 3 Gün", foto: "https://images.unsplash.com/photo-1641128324972-af3212f0f6bd?w=1000&q=80", tarih: "Peribacaları, yeraltı şehirleri ve gün doğumu balon turlarıyla masalsı Kapadokya.", yemekler: ["Testi Kebabı", "Düğü Çorbası", "Kuru Kaymak"], yerler: ["Uçhisar Kalesi", "Göreme Açık Hava Müzesi", "Paşabağ ve Devrent Vadisi", "Avanos Çömlek Atölyeleri", "Ürgüp ve Üç Güzeller", "Kaymaklı / Derinkuyu Yeraltı Şehri", "Kızılçukur Vadisi", "Kapadokya"] },
  { id: "gaziantep", ad: "Gaziantep", bolge: "Güneydoğu Anadolu", kategori: "gastronomi", sure: "2 Gün", foto: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1000&q=80", tarih: "UNESCO gastronomi şehri; Zeugma Mozaik Müzesi ve tarihi hanlarıyla ünlüdür.", yemekler: ["Beyran Çorbası", "Fıstıklı Baklava", "Katmer", "Küşleme", "Ali Nazik"], yerler: ["Zeugma Mozaik Müzesi", "Gaziantep Kalesi", "Bakırcılar Çarşısı ve Zincirli Bedesten", "Tahmis Kahvesi ve Bey Mahallesi", "Rumkale ve Halfeti Tekne Turu"] },
  { id: "mugla", ad: "Muğla", bolge: "Ege", kategori: "doga", sure: "4 - 5 Gün", foto: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1000&q=80", tarih: "Ölüdeniz, Azmak Nehri ve Bodrum Kalesi ile benzersiz bir kıyı rotasıdır.", yemekler: ["Çökertme Kebabı", "Kabak Çiçeği Dolması", "Bodrum Mandalin Tatlısı"], yerler: ["Akyaka ve Azmak Nehri", "Dalyan ve İztuzu Plajı", "Kayaköy ve Ölüdeniz", "Saklıkent Kanyonu", "Bodrum Kalesi ve Antik Tiyatro"] },
  { id: "diyarbakir", ad: "Diyarbakır", bolge: "Güneydoğu Anadolu", kategori: "tarihi", sure: "2 - 3 Gün", foto: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=1000&q=80", tarih: "UNESCO mirası surları, Hevsel Bahçeleri ve bazalt taşlı hanlarıyla kadim bir kent.", yemekler: ["Ciğer Kebabı", "Kaburga Dolması", "Meftune", "Burma Kadayıf"], yerler: ["Hasan Paşa Hanı ve Ulu Camii", "Dört Ayaklı Minare", "Sülüklü Han", "Surp Giragos Ermeni Kilisesi", "Meryem Ana Süryani Kadim Kilisesi", "İçkale Müze Kompleksi", "Saint George Kilisesi", "Keçi Burcu ve Hevsel Bahçeleri", "On Gözlü Köprü", "Zerzevan Kalesi", "Eğil Peygamber Kabirleri"] }
];

// =========================================================
// 3. ROTALAR, FİLTRELEME, #HASH DESTEĞİ VE BEĞENİ SAYACI
// =========================================================
document.addEventListener("DOMContentLoaded", function () {
  var liste = document.getElementById("rotalar-listesi");
  if (liste) {
    function kartlariCiz(veri) {
      if (veri.length === 0) {
        liste.innerHTML = '<div class="col-12"><div class="alert alert-warning">Aradığınız kritere uygun şehir bulunamadı.</div></div>';
        return;
      }
      liste.innerHTML = veri.map(function (sehir) {
        var idx = SEHIRLER_DATA.findIndex(function (x) { return x.id === sehir.id; });
        var badgeClass = sehir.kategori === "tarihi" ? "badge-ana" : sehir.kategori === "doga" ? "badge-ikincil" : "badge-vurgu";
        var katAd = sehir.kategori === "tarihi" ? "Tarihi" : sehir.kategori === "doga" ? "Doğa" : "Gastronomi";
        return (
          '<div class="col-md-6 col-lg-4 mb-4">' +
          '<div class="card gezi-card">' +
          '<img src="' + sehir.foto + '" alt="' + sehir.ad + '">' +
          '<div class="card-body"><div>' +
          '<div class="d-flex justify-content-between align-items-center mb-2">' +
          '<span class="badge ' + badgeClass + '">' + katAd + '</span>' +
          '<small class="text-muted font-weight-bold"><i class="fa-regular fa-clock mr-1"></i>' + sehir.sure + '</small>' +
          '</div>' +
          '<h5 class="card-title mb-1">' + sehir.ad + '</h5>' +
          '<small class="text-muted d-block mb-2">' + sehir.bolge + ' • ' + sehir.yerler.length + ' Nokta</small>' +
          '<p class="card-text small">' + sehir.tarih.substring(0, 90) + '...</p>' +
          '</div>' +
          '<button type="button" class="btn btn-primary btn-sm btn-block mt-3" onclick="sehirDetayAc(' + idx + ')">Tarihi, Yemekleri & Rotaları Gör</button>' +
          '</div></div></div>'
        );
      }).join("");
    }

    function filtreUygula(kat) {
      document.querySelectorAll(".filter-btn").forEach(function (b) {
        var aktif = b.getAttribute("data-filter") === kat;
        b.classList.toggle("active", aktif);
        b.classList.toggle("btn-warning", aktif);
        b.classList.toggle("btn-outline-warning", !aktif);
      });
      kartlariCiz(kat === "all" ? SEHIRLER_DATA : SEHIRLER_DATA.filter(function (s) { return s.kategori === kat; }));
    }

    // URL'deki #tarihi / #doga / #gastronomi alt başlığına göre filtrele
    function hashKontrol() {
      var h = window.location.hash.replace("#", "");
      if (h === "tarihi" || h === "doga" || h === "gastronomi") {
        filtreUygula(h);
      } else {
        filtreUygula("all");
      }
    }
    hashKontrol();
    window.addEventListener("hashchange", hashKontrol);

    document.querySelectorAll(".filter-btn").forEach(function (fBtn) {
      fBtn.addEventListener("click", function () {
        filtreUygula(this.getAttribute("data-filter"));
      });
    });

    var aramaInput = document.getElementById("rota-arama");
    if (aramaInput) {
      aramaInput.addEventListener("input", function () {
        var q = this.value.toLowerCase().trim();
        kartlariCiz(SEHIRLER_DATA.filter(function (s) {
          return s.ad.toLowerCase().includes(q) ||
            s.bolge.toLowerCase().includes(q) ||
            s.yemekler.some(function (y) { return y.toLowerCase().includes(q); });
        }));
      });
    }
  }

  // Beğeni Sayacı
  var begeniBtn = document.getElementById("btn-begeni");
  var begeniSayisi = document.getElementById("begeni-sayisi");
  var sayac = 128;
  if (begeniBtn && begeniSayisi) {
    begeniBtn.addEventListener("click", function () {
      sayac++;
      begeniSayisi.textContent = sayac;
    });
  }
});

// 4. ŞEHİR DETAY MODALI
function sehirDetayAc(index) {
  var s = SEHIRLER_DATA[index];
  document.getElementById("modalSehirAd").innerHTML = s.ad + ' <span class="badge badge-ikincil ml-2"><i class="fa-regular fa-clock mr-1"></i>' + s.sure + '</span>';
  document.getElementById("modalFoto").src = s.foto;
  document.getElementById("modalTarih").textContent = s.tarih;
  document.getElementById("modalYerler").innerHTML = s.yerler.map(function (y, i) { return '<li class="mb-1"><strong>' + (i + 1) + '.</strong> ' + y + '</li>'; }).join("");
  document.getElementById("modalYemekler").innerHTML = s.yemekler.map(function (m) { return '<span class="badge badge-vurgu mr-1 mb-1 p-2"><i class="fa-solid fa-utensils mr-1"></i>' + m + '</span>'; }).join("");
  if (window.$) $("#sehirDetayModal").modal("show");
}
