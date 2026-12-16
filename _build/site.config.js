/* Public address and search-engine texts.
   When the site moves to its own domain, change `base` (keep the trailing slash) and run:  node _build/build.js */
module.exports = {
  base: "https://hacky-sec.github.io/vanthex/",
  name: "Vanthex Security",

  // Home page <title> / meta description
  home: {
    en: { title: "Penetration Testing & Social Engineering Services | Vanthex Security",
      desc: "Manual penetration testing and social engineering assessments for network, web, mobile, API, cloud and Wi-Fi, with a free retest and audit-ready reports." },
    tr: { title: "Sızma Testi (Pentest) ve Sosyal Mühendislik | Vanthex Security",
      desc: "İç ağ, dış ağ, web, mobil, API, bulut ve kablosuz ağ için sızma testi (penetrasyon testi) ve oltalama simülasyonu. Ücretsiz doğrulama testi dahil." },
  },

  // Per service: Turkish file name, and Turkish title/description. English ones come from services.js (title, short).
  services: {
    "internal-network": { slug: "ic-ag-sizma-testi", title: "İç Ağ Sızma Testi (Internal Pentest) | Vanthex Security",
      desc: "İç ağ sızma testi: Active Directory saldırıları, yatay hareket, yetki yükseltme ve ağ segmentasyonu. PCI DSS ve BDDK denetimlerine uygun raporlama." },
    "external-network": { slug: "dis-ag-sizma-testi", title: "Dış Ağ Sızma Testi (External Pentest) | Vanthex Security",
      desc: "Dış ağ sızma testi: internete açık sunucu, VPN, e-posta ve servislerinizi bir saldırganın gözünden test ederiz. Ücretsiz doğrulama testi dahil." },
    "web-application": { slug: "web-uygulama-sizma-testi", title: "Web Uygulama Sızma Testi (Web Pentest) | Vanthex Security",
      desc: "Web uygulama sızma testi: OWASP Top 10, yetkilendirme, enjeksiyon ve iş mantığı hataları için manuel pentest ve çözüm adımlı rapor." },
    "mobile-application": { slug: "mobil-uygulama-sizma-testi", title: "Mobil Uygulama Sızma Testi (iOS, Android) | Vanthex Security",
      desc: "iOS ve Android mobil uygulama sızma testi: OWASP MASVS temelli statik ve dinamik analiz, veri saklama, ağ iletişimi ve API güvenliği." },
    "api-security": { slug: "api-guvenlik-testi", title: "API Güvenlik ve Sızma Testi | Vanthex Security",
      desc: "REST, GraphQL ve SOAP servisleri için API sızma testi: OWASP API Security Top 10, yetkilendirme (BOLA), token yönetimi ve istek sınırlaması." },
    "cloud-security": { slug: "bulut-guvenlik-testi", title: "Bulut Güvenlik Testi (AWS, Azure, Google Cloud) | Vanthex Security",
      desc: "AWS, Azure ve Google Cloud için bulut güvenlik değerlendirmesi: IAM, yetki yükseltme yolları, açık depolama ve Kubernetes güvenliği." },
    "wireless-network": { slug: "kablosuz-ag-sizma-testi", title: "Kablosuz Ağ (Wi-Fi) Sızma Testi | Vanthex Security",
      desc: "Kablosuz ağ sızma testi: WPA2/WPA3, 802.1X, sahte erişim noktası ve misafir ağı izolasyonu. Ofis, şube ve mağazalarınızda yerinde test." },
    "dos-ddos": { slug: "ddos-testi", title: "DDoS Testi ve DoS Dayanıklılık Testi | Vanthex Security",
      desc: "Kontrollü DDoS testi: hacim, protokol ve uygulama katmanı saldırılarında servislerinizin ve DDoS korumanızın dayanıklılığını ölçeriz." },
    "phishing-simulation": { slug: "oltalama-simulasyonu", title: "Oltalama (Phishing) Simülasyonu ve Testi | Vanthex Security",
      desc: "Oltalama simülasyonu ile çalışanlarınızın tıklama, parola girme ve bildirme oranlarını ölçün. Departman bazında sonuç ve farkındalık desteği." },
    "spear-phishing": { slug: "hedefli-oltalama-testi", title: "Hedefli Oltalama (Spear Phishing) Testi | Vanthex Security",
      desc: "Yönetici ve finans ekiplerine yönelik hedefli oltalama testi: açık kaynak istihbaratıyla hazırlanan gerçekçi ve kontrollü senaryolar." },
    "vishing": { slug: "vishing-sosyal-muhendislik-testi", title: "Vishing ve Sosyal Mühendislik Testi | Vanthex Security",
      desc: "Telefonla (vishing) ve yüz yüze sosyal mühendislik testi: yardım masası ve kimlik doğrulama süreçlerinizin kandırılıp kandırılamadığını ölçeriz." },
    "security-awareness-training": { slug: "bilgi-guvenligi-farkindalik-egitimi", title: "Bilgi Güvenliği Farkındalık Eğitimi | Vanthex Security",
      desc: "Canlı bilgi güvenliği farkındalık eğitimi: oltalama, parola güvenliği ve MFA. Quiz sonuçları ve katılım kaydıyla PCI DSS 12.6 kanıtı." },
  },

  // Labels that are attributes, so they are not in the page dictionary
  ariaTR: { "Attack surface": "Saldırı yüzeyi", "Language": "Dil", "Main": "Ana menü", "Menu": "Menü", "Email": "E-posta", "Breadcrumb": "Sayfa yolu", "On this page": "Bu sayfada" },
};
