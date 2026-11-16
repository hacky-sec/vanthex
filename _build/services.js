/* Content for the service detail pages (EN + TR).
   Edit text here, then run:  node _build/build.js   to regenerate services/*.html
   Fields: short (card/meta), lead, mode (how the work is delivered: on site / remote), appr (approach), std (references),
   ptes (pentest pages only): PTES phase shown as a tag on each of the 5 method steps,
   scope [title, text] x6, method [title, text] x5, find [text] x6, when [text] x4, faq [q, a] x2, extra (one extra deliverable). */

module.exports = [
  {
    slug: "internal-network", key: "int", group: "pt", icon: "i-network",
    ptes: ["Intelligence Gathering", "Exploitation", "Post-Exploitation", "Post-Exploitation", "Reporting"],
    en: {
      title: "Internal Network Penetration Test",
      short: "Simulates an attacker or malicious insider already inside your network.",
      lead: "Assume an attacker already has a foothold: a phished laptop, a rogue device or a compromised supplier. How far could they go? Our internal penetration test follows the same path a real adversary would, from a single network port to your most critical systems.",
      mode: "On site, or remotely through a virtual machine or device you place in your network",
      appr: "Grey box (standard user account) or black box (network access only)",
      std: "PTES, MITRE ATT&CK, NIST SP 800-115",
      scope: [
        ["Active Directory", "Kerberoasting, AS-REP roasting, ACL abuse, delegation and AD CS misconfigurations."],
        ["Credential attacks", "Password spraying, hash capture and relay (LLMNR/NBT-NS, SMB, NTLM) and credential reuse."],
        ["Lateral movement", "Movement between servers and workstations using captured credentials and remote management protocols."],
        ["Privilege escalation", "Local and domain escalation paths up to Domain Admin or equivalent."],
        ["Network segmentation", "Whether critical zones (production, OT, PCI, management) are really isolated from user networks."],
        ["Internal services", "Databases, file shares, management interfaces, legacy protocols and unpatched systems."]
      ],
      method: [
        ["Discovery", "Map live hosts, services and the Active Directory structure from the starting point you define."],
        ["Initial access", "Capture or guess the first credentials, or exploit a vulnerable internal service."],
        ["Escalation & lateral movement", "Chain weaknesses to move towards high-value systems, step by step."],
        ["Objective", "Reach agreed targets (e.g. Domain Admin, finance server, customer database) and prove impact safely."],
        ["Reporting", "Document the full attack path with evidence and prioritised fixes for each step."]
      ],
      find: [
        "Weak or reused passwords on privileged accounts",
        "LLMNR/NBT-NS enabled, allowing credential capture",
        "SMB signing not enforced, enabling relay attacks",
        "Kerberoastable service accounts with weak passwords",
        "Misconfigured AD Certificate Services (AD CS) templates",
        "Flat network with no segmentation between user and server zones"
      ],
      when: [
        "You want to know the impact of a compromised endpoint or insider",
        "After a major infrastructure or Active Directory change",
        "Your regulator or auditor requires regular internal testing (e.g. PCI DSS, BDDK)",
        "Before and after a network segmentation project"
      ],
      faq: [
        ["Do you need to be on site?", "Not necessarily. We can test on site or remotely through a preconfigured virtual machine or device that you place in your network."],
        ["Will testing disrupt our systems?", "We avoid denial-of-service techniques and agree on sensitive systems and time windows in advance. Any risky step is discussed with you before we take it."]
      ],
      extra: "Attack path diagram from initial access to objective"
    },
    tr: {
      title: "İç Ağ Sızma Testi",
      short: "Ağınıza erişim sağlamış bir saldırganı veya kötü niyetli bir çalışanı simüle eder.",
      lead: "Bir saldırganın içeride dayanak noktası edindiğini varsayın: oltalamayla ele geçirilmiş bir dizüstü, izinsiz bir cihaz ya da ele geçirilmiş bir tedarikçi. Ne kadar ilerleyebilir? İç ağ sızma testimiz gerçek bir saldırganın izleyeceği yolu izler; tek bir ağ portundan en kritik sistemlerinize kadar.",
      mode: "Yerinde veya ağınıza yerleştirdiğiniz sanal makine ya da cihaz üzerinden uzaktan",
      appr: "Gri kutu (standart kullanıcı hesabı) veya siyah kutu (yalnızca ağ erişimi)",
      std: "PTES, MITRE ATT&CK, NIST SP 800-115",
      scope: [
        ["Active Directory", "Kerberoasting, AS-REP roasting, ACL istismarı, yetki devri (delegation) ve AD CS yapılandırma hataları."],
        ["Kimlik bilgisi saldırıları", "Parola püskürtme, hash yakalama ve aktarma (LLMNR/NBT-NS, SMB, NTLM) ve parola tekrarı."],
        ["Yatay hareket", "Ele geçirilen kimlik bilgileri ve uzaktan yönetim protokolleriyle sunucular ve istemciler arasında ilerleme."],
        ["Yetki yükseltme", "Domain Admin veya eşdeğerine kadar yerel ve etki alanı yetki yükseltme yolları."],
        ["Ağ segmentasyonu", "Kritik bölgelerin (üretim, OT, PCI, yönetim) kullanıcı ağlarından gerçekten ayrılıp ayrılmadığı."],
        ["İç servisler", "Veritabanları, dosya paylaşımları, yönetim arayüzleri, eski protokoller ve yamasız sistemler."]
      ],
      method: [
        ["Keşif", "Belirlediğiniz başlangıç noktasından aktif cihazları, servisleri ve Active Directory yapısını çıkarırız."],
        ["İlk erişim", "İlk kimlik bilgilerini yakalar veya tahmin eder ya da zafiyetli bir iç servisi istismar ederiz."],
        ["Yetki yükseltme ve yatay hareket", "Zafiyetleri zincirleyerek adım adım değerli sistemlere ilerleriz."],
        ["Hedef", "Kararlaştırılan hedeflere (ör. Domain Admin, finans sunucusu, müşteri veritabanı) ulaşır, etkiyi güvenli şekilde kanıtlarız."],
        ["Raporlama", "Tüm saldırı yolunu kanıtlarıyla ve her adım için önceliklendirilmiş çözümlerle belgeleriz."]
      ],
      find: [
        "Ayrıcalıklı hesaplarda zayıf veya tekrar kullanılan parolalar",
        "Kimlik bilgisi yakalamaya izin veren açık LLMNR/NBT-NS",
        "Zorunlu olmayan SMB imzalama ve buna bağlı aktarma (relay) saldırıları",
        "Zayıf parolalı, Kerberoasting'e açık servis hesapları",
        "Hatalı yapılandırılmış AD Sertifika Servisleri (AD CS) şablonları",
        "Kullanıcı ve sunucu bölgeleri arasında segmentasyon olmayan düz ağ"
      ],
      when: [
        "Ele geçirilmiş bir cihazın veya içeriden tehdidin etkisini görmek istediğinizde",
        "Büyük bir altyapı veya Active Directory değişikliğinden sonra",
        "Düzenleyici veya denetçi düzenli iç ağ testi istediğinde (ör. PCI DSS, BDDK)",
        "Bir ağ segmentasyonu projesinden önce ve sonra"
      ],
      faq: [
        ["Yerinde olmanız gerekiyor mu?", "Şart değil. Testi yerinde ya da ağınıza yerleştirdiğiniz önceden yapılandırılmış bir sanal makine veya cihaz üzerinden uzaktan yapabiliriz."],
        ["Test sistemlerimizi aksatır mı?", "Hizmet dışı bırakma tekniklerinden kaçınır, hassas sistemleri ve zaman pencerelerini önceden belirleriz. Riskli her adımı uygulamadan önce sizinle konuşuruz."]
      ],
      extra: "İlk erişimden hedefe kadar saldırı yolu diyagramı"
    }
  },
  {
    slug: "external-network", key: "ext", group: "pt", icon: "i-globe",
    ptes: ["Intelligence Gathering", "Intelligence Gathering", "Vulnerability Analysis", "Exploitation", "Reporting"],
    en: {
      title: "External Network Penetration Test",
      short: "Tests everything exposed to the internet, the way an outside attacker sees it.",
      lead: "Your internet-facing systems are scanned by attackers every day. We look at them the same way: we discover what you expose (often more than your asset inventory shows) and test whether any of it can be used to get in.",
      mode: "Fully remote, from the internet",
      appr: "Black box, starting from your domains and IP ranges",
      std: "PTES, OWASP, NIST SP 800-115",
      scope: [
        ["Attack surface discovery", "Subdomains, forgotten hosts, cloud assets and leaked information linked to your organisation."],
        ["Perimeter devices", "Firewalls, VPN gateways and remote access solutions, including known critical vulnerabilities."],
        ["Exposed services", "Remote desktop, SSH, databases, management panels and other services that should not be public."],
        ["Mail and DNS", "Email security (SPF, DKIM, DMARC), DNS configuration and zone information leaks."],
        ["Web-facing assets", "A baseline security review of websites and portals found during discovery."],
        ["Credential exposure", "Leaked credentials and password spraying against internet-facing logins, within agreed limits."]
      ],
      method: [
        ["Reconnaissance", "Passive and active discovery of everything linked to your domains and IP ranges."],
        ["Enumeration", "Identify services, versions and configurations on every reachable host."],
        ["Vulnerability analysis", "Validate results manually to remove scanner false positives."],
        ["Exploitation", "Safely exploit confirmed weaknesses to show real impact, such as gaining internal access."],
        ["Reporting", "List exposed assets and findings, prioritised by how easily they could be abused."]
      ],
      find: [
        "Unpatched VPN or firewall with a known critical vulnerability",
        "Remote desktop or database ports open to the internet",
        "Forgotten test or staging servers with default credentials",
        "Missing or weak DMARC policy allowing email spoofing",
        "Outdated TLS configurations and expired certificates",
        "Admin panels exposed without multi-factor authentication"
      ],
      when: [
        "You want an outside view of what you expose",
        "After an acquisition, migration or new internet-facing service",
        "As part of annual compliance testing",
        "When a critical vulnerability affects your perimeter products"
      ],
      faq: [
        ["Do we need to inform our hosting or cloud provider?", "Some providers require notification or have testing policies. We check this during scoping and help you prepare any notices."],
        ["Do you only test the IPs we provide?", "We test the agreed scope and report any additional assets we discover, so you can decide whether to include them."]
      ],
      extra: "Inventory of discovered internet-facing assets"
    },
    tr: {
      title: "Dış Ağ Sızma Testi",
      short: "İnternete açık tüm varlıklarınızı, dışarıdaki bir saldırganın gözünden test eder.",
      lead: "İnternete açık sistemleriniz her gün saldırganlar tarafından taranıyor. Biz de onlara aynı gözle bakarız: dışarıya neyi açtığınızı (çoğu zaman envanterinizde görünenden fazlasını) keşfeder, bunlardan herhangi birinin içeri girmek için kullanılıp kullanılamayacağını test ederiz.",
      mode: "Tamamen uzaktan, internet üzerinden",
      appr: "Alan adlarınızdan ve IP bloklarınızdan başlayan siyah kutu",
      std: "PTES, OWASP, NIST SP 800-115",
      scope: [
        ["Saldırı yüzeyi keşfi", "Kurumunuzla bağlantılı alt alan adları, unutulmuş sunucular, bulut varlıkları ve sızmış bilgiler."],
        ["Sınır cihazları", "Güvenlik duvarları, VPN ağ geçitleri ve uzaktan erişim çözümleri; bilinen kritik zafiyetler dahil."],
        ["Açık servisler", "Uzak masaüstü, SSH, veritabanları, yönetim panelleri ve internete açık olmaması gereken diğer servisler."],
        ["E-posta ve DNS", "E-posta güvenliği (SPF, DKIM, DMARC), DNS yapılandırması ve bölge bilgisi sızıntıları."],
        ["Web'e açık varlıklar", "Keşif sırasında bulunan web siteleri ve portalların temel güvenlik incelemesi."],
        ["Kimlik bilgisi maruziyeti", "Sızmış kimlik bilgileri ve internete açık giriş ekranlarına, kararlaştırılan sınırlar içinde parola püskürtme."]
      ],
      method: [
        ["Keşif", "Alan adlarınız ve IP bloklarınızla bağlantılı her şeyin pasif ve aktif keşfi."],
        ["Numaralandırma", "Erişilebilen her sunucuda servisleri, sürümleri ve yapılandırmaları belirleriz."],
        ["Zafiyet analizi", "Tarayıcı kaynaklı yanlış pozitifleri ayıklamak için sonuçları manuel doğrularız."],
        ["İstismar", "Doğrulanan zafiyetleri güvenli şekilde istismar eder, iç ağa erişim gibi gerçek etkiyi gösteririz."],
        ["Raporlama", "Açık varlıkları ve bulguları, kötüye kullanım kolaylığına göre önceliklendirerek listeleriz."]
      ],
      find: [
        "Bilinen kritik zafiyeti olan yamasız VPN veya güvenlik duvarı",
        "İnternete açık uzak masaüstü veya veritabanı portları",
        "Varsayılan parolalı, unutulmuş test veya hazırlık sunucuları",
        "E-posta sahteciliğine izin veren eksik veya zayıf DMARC politikası",
        "Eski TLS yapılandırmaları ve süresi dolmuş sertifikalar",
        "Çok faktörlü doğrulama olmadan açık yönetim panelleri"
      ],
      when: [
        "Dışarıya neyi açtığınızı dışarıdan görmek istediğinizde",
        "Bir satın alma, taşıma veya yeni internete açık servis sonrasında",
        "Yıllık uyumluluk testlerinin parçası olarak",
        "Sınır ürünlerinizi etkileyen kritik bir zafiyet yayımlandığında"
      ],
      faq: [
        ["Barındırma veya bulut sağlayıcımızı bilgilendirmemiz gerekir mi?", "Bazı sağlayıcılar bildirim ister veya test politikaları vardır. Bunu kapsam aşamasında kontrol eder, gerekli bildirimleri hazırlamanıza yardımcı oluruz."],
        ["Yalnızca verdiğimiz IP'leri mi test ediyorsunuz?", "Kararlaştırılan kapsamı test eder, keşfettiğimiz ek varlıkları da raporlarız; kapsama alıp almamaya siz karar verirsiniz."]
      ],
      extra: "Keşfedilen internete açık varlıkların envanteri"
    }
  },
  {
    slug: "web-application", key: "web", group: "pt", icon: "i-browser",
    ptes: ["Threat Modeling", "Vulnerability Analysis", "Vulnerability Analysis", "Exploitation", "Reporting"],
    en: {
      title: "Web Application Penetration Test",
      short: "In-depth testing of your web apps against OWASP Top 10 and business logic flaws.",
      lead: "Web applications hold your customers' data and your business logic, which makes them the most common target. We test your application manually, as an outsider and as every user role, to find the flaws automated scanners miss.",
      mode: "Remote, against your test or production environment",
      appr: "Grey box with test accounts per role (recommended); black and white box available",
      std: "OWASP WSTG, OWASP Top 10, OWASP ASVS",
      scope: [
        ["Authentication", "Login, password reset, MFA, session handling and account takeover scenarios."],
        ["Authorisation", "Access control between users and roles, including IDOR and privilege escalation."],
        ["Injection", "SQL, NoSQL, command and template injection, and cross-site scripting (XSS)."],
        ["Server-side flaws", "SSRF, file upload, path traversal, deserialisation and XXE."],
        ["Business logic", "Abuse of workflows such as payments, discounts, approvals and limits."],
        ["Configuration", "Security headers, CORS, cookies, error handling and exposed debug features."]
      ],
      method: [
        ["Mapping", "Understand the application, its roles and its critical functions together with your team."],
        ["Automated support", "Run tools for coverage, then focus manual effort where it matters."],
        ["Manual testing", "Test every function by hand, following OWASP WSTG, for each role in scope."],
        ["Exploitation", "Demonstrate realistic impact, such as data access or account takeover."],
        ["Reporting & retest", "Developer-friendly findings with reproduction steps, then verification of your fixes."]
      ],
      find: [
        "Insecure direct object references exposing other users' data",
        "Stored or reflected cross-site scripting (XSS)",
        "Password reset flows that allow account takeover",
        "SQL injection in search or filter parameters",
        "Missing rate limiting on login and OTP verification",
        "Sensitive data or stack traces in error messages"
      ],
      when: [
        "Before launching a new application or major release",
        "Your application processes payments or personal data",
        "Customers or partners ask for a penetration test report",
        "Periodically, as part of a secure development lifecycle"
      ],
      faq: [
        ["Should we test production or staging?", "A staging environment that mirrors production is ideal. If we test production, we agree on safe limits and avoid destructive actions."],
        ["Can testing follow our release cycle?", "Yes. We can align testing with your releases and retest specific changes between full assessments."]
      ],
      extra: "Developer-friendly reproduction steps for every finding"
    },
    tr: {
      title: "Web Uygulama Sızma Testi",
      short: "Web uygulamalarınızın OWASP Top 10 ve iş mantığı hatalarına karşı derinlemesine testi.",
      lead: "Web uygulamaları müşteri verilerinizi ve iş mantığınızı barındırır; bu yüzden en sık hedef alınan varlıklardır. Uygulamanızı hem dışarıdan hem her kullanıcı rolüyle manuel olarak test eder, otomatik tarayıcıların kaçırdığı açıkları buluruz.",
      mode: "Uzaktan; test veya canlı ortamınız üzerinde",
      appr: "Her rol için test hesaplı gri kutu (önerilen); siyah ve beyaz kutu da mümkün",
      std: "OWASP WSTG, OWASP Top 10, OWASP ASVS",
      scope: [
        ["Kimlik doğrulama", "Giriş, parola sıfırlama, MFA, oturum yönetimi ve hesap ele geçirme senaryoları."],
        ["Yetkilendirme", "Kullanıcılar ve roller arası erişim kontrolü; IDOR ve yetki yükseltme dahil."],
        ["Enjeksiyon", "SQL, NoSQL, komut ve şablon enjeksiyonu ile siteler arası betik çalıştırma (XSS)."],
        ["Sunucu tarafı açıklar", "SSRF, dosya yükleme, dizin geçişi, serileştirme ve XXE."],
        ["İş mantığı", "Ödeme, indirim, onay ve limit gibi iş akışlarının kötüye kullanımı."],
        ["Yapılandırma", "Güvenlik başlıkları, CORS, çerezler, hata yönetimi ve açık kalmış hata ayıklama özellikleri."]
      ],
      method: [
        ["Haritalama", "Uygulamayı, rollerini ve kritik fonksiyonlarını ekibinizle birlikte anlarız."],
        ["Otomasyon desteği", "Kapsam için araçları çalıştırır, manuel eforu önemli noktalara yoğunlaştırırız."],
        ["Manuel test", "Kapsamdaki her rol için her fonksiyonu OWASP WSTG'ye göre elle test ederiz."],
        ["İstismar", "Veri erişimi veya hesap ele geçirme gibi gerçekçi etkiyi gösteririz."],
        ["Raporlama ve doğrulama", "Geliştiriciye uygun, adım adım tekrarlanabilir bulgular; ardından düzeltmelerin doğrulanması."]
      ],
      find: [
        "Diğer kullanıcıların verilerini açığa çıkaran güvensiz doğrudan nesne referansları (IDOR)",
        "Kalıcı veya yansıtılan XSS",
        "Hesap ele geçirmeye izin veren parola sıfırlama akışları",
        "Arama veya filtre parametrelerinde SQL enjeksiyonu",
        "Giriş ve OTP doğrulamada eksik hız sınırlaması",
        "Hata mesajlarında hassas veri veya yığın izi (stack trace)"
      ],
      when: [
        "Yeni bir uygulamayı veya büyük bir sürümü yayına almadan önce",
        "Uygulamanız ödeme veya kişisel veri işliyorsa",
        "Müşteriler veya iş ortakları sızma testi raporu istediğinde",
        "Güvenli yazılım geliştirme sürecinin parçası olarak düzenli aralıklarla"
      ],
      faq: [
        ["Canlı ortamı mı, test ortamını mı test etmeliyiz?", "Canlıyla aynı olan bir test ortamı idealdir. Canlı ortamı test edersek güvenli sınırları birlikte belirler, yıkıcı işlemlerden kaçınırız."],
        ["Testler sürüm takvimimize uyabilir mi?", "Evet. Testleri sürümlerinizle hizalayabilir, kapsamlı testler arasında belirli değişiklikleri yeniden test edebiliriz."]
      ],
      extra: "Her bulgu için geliştiriciye uygun tekrar üretme adımları"
    }
  },
  {
    slug: "mobile-application", key: "mob", group: "pt", icon: "i-mobile",
    ptes: ["Pre-engagement", "Vulnerability Analysis", "Vulnerability Analysis", "Exploitation", "Reporting"],
    en: {
      title: "Mobile Application Penetration Test",
      short: "iOS and Android testing based on OWASP MASVS, from the binary to the backend.",
      lead: "A mobile app is a client you hand to every user, including attackers. We examine what is inside the app, how it stores and transmits data, and how it talks to your backend APIs.",
      mode: "Remote, using the app builds (APK/IPA) you provide",
      appr: "Grey box with test accounts; source code review optional",
      std: "OWASP MASVS, OWASP MASTG",
      scope: [
        ["Static analysis", "Decompile the app to find hard-coded secrets, insecure code and weak cryptography."],
        ["Dynamic analysis", "Instrument the running app to observe and manipulate its behaviour."],
        ["Data storage", "Sensitive data in local storage, logs, caches, backups and screenshots."],
        ["Network communication", "TLS configuration, certificate pinning and the security of backend traffic."],
        ["Platform interaction", "Deep links, intents, WebViews, permissions and inter-app communication."],
        ["Resilience", "Root/jailbreak detection, tamper protection and anti-debugging controls."]
      ],
      method: [
        ["Setup", "Install the app on rooted/jailbroken test devices and set up traffic interception."],
        ["Static review", "Analyse the binary (APK/IPA) for secrets and insecure implementations."],
        ["Dynamic testing", "Test runtime behaviour, local storage and communication with the backend."],
        ["Backend testing", "Test the APIs the app uses for authorisation and logic flaws."],
        ["Reporting", "Findings mapped to MASVS controls, with platform-specific remediation."]
      ],
      find: [
        "API keys or secrets hard-coded in the application",
        "Sensitive data stored unencrypted on the device",
        "Missing certificate pinning, or pinning that is easy to bypass",
        "Exported components or deep links that skip authentication",
        "Backend APIs that trust data sent by the app",
        "Debug logs containing tokens or personal data"
      ],
      when: [
        "Before publishing a new app or major version",
        "Your app handles payments, health or identity data",
        "App stores, partners or regulators ask for security evidence",
        "After moving to a new framework (e.g. Flutter, React Native)"
      ],
      faq: [
        ["Do you need the source code?", "No, we can work from the published or test build. Source code access lets us go deeper in less time."],
        ["Do you test both iOS and Android?", "Yes. The platforms are tested separately because their security models differ; you can choose one or both."]
      ],
      extra: "Findings mapped to OWASP MASVS controls"
    },
    tr: {
      title: "Mobil Uygulama Sızma Testi",
      short: "OWASP MASVS temelli iOS ve Android testleri; uygulama dosyasından arka uca kadar.",
      lead: "Mobil uygulama, saldırganlar dahil her kullanıcıya teslim ettiğiniz bir istemcidir. Uygulamanın içinde ne olduğunu, veriyi nasıl sakladığını ve ilettiğini, arka uç API'lerinizle nasıl konuştuğunu inceleriz.",
      mode: "Uzaktan; sağladığınız uygulama paketleri (APK/IPA) ile",
      appr: "Test hesaplı gri kutu; kaynak kod incelemesi isteğe bağlı",
      std: "OWASP MASVS, OWASP MASTG",
      scope: [
        ["Statik analiz", "Gömülü gizli anahtarları, güvensiz kodu ve zayıf kriptografiyi bulmak için uygulamayı tersine çeviririz."],
        ["Dinamik analiz", "Çalışan uygulamanın davranışını izler ve manipüle ederiz."],
        ["Veri saklama", "Yerel depolama, loglar, önbellek, yedekler ve ekran görüntülerindeki hassas veriler."],
        ["Ağ iletişimi", "TLS yapılandırması, sertifika sabitleme ve arka uç trafiğinin güvenliği."],
        ["Platform etkileşimi", "Deep link'ler, intent'ler, WebView'lar, izinler ve uygulamalar arası iletişim."],
        ["Dayanıklılık", "Root/jailbreak tespiti, kurcalama koruması ve hata ayıklama karşıtı kontroller."]
      ],
      method: [
        ["Kurulum", "Uygulamayı root/jailbreak'li test cihazlarına kurar, trafik yakalamayı hazırlarız."],
        ["Statik inceleme", "APK/IPA dosyasını gizli anahtarlar ve güvensiz uygulamalar için analiz ederiz."],
        ["Dinamik test", "Çalışma zamanı davranışını, yerel depolamayı ve arka uçla iletişimi test ederiz."],
        ["Arka uç testi", "Uygulamanın kullandığı API'leri yetkilendirme ve mantık hataları açısından test ederiz."],
        ["Raporlama", "MASVS kontrolleriyle eşleştirilmiş, platforma özel çözümler içeren bulgular."]
      ],
      find: [
        "Uygulamaya gömülü API anahtarları veya gizli bilgiler",
        "Cihazda şifrelenmeden saklanan hassas veriler",
        "Eksik ya da kolayca atlatılabilen sertifika sabitleme",
        "Kimlik doğrulamayı atlayan dışa açık bileşenler veya deep link'ler",
        "Uygulamadan gelen veriye körü körüne güvenen arka uç API'leri",
        "Token veya kişisel veri içeren hata ayıklama logları"
      ],
      when: [
        "Yeni bir uygulamayı veya büyük bir sürümü yayımlamadan önce",
        "Uygulamanız ödeme, sağlık veya kimlik verisi işliyorsa",
        "Uygulama mağazaları, iş ortakları veya düzenleyiciler güvenlik kanıtı istediğinde",
        "Yeni bir altyapıya geçtikten sonra (ör. Flutter, React Native)"
      ],
      faq: [
        ["Kaynak koda ihtiyacınız var mı?", "Hayır, yayımlanmış veya test sürümü üzerinden çalışabiliriz. Kaynak kod erişimi daha kısa sürede daha derine inmemizi sağlar."],
        ["Hem iOS hem Android'i test ediyor musunuz?", "Evet. Güvenlik modelleri farklı olduğu için platformlar ayrı test edilir; birini veya ikisini seçebilirsiniz."]
      ],
      extra: "OWASP MASVS kontrolleriyle eşleştirilmiş bulgular"
    }
  },
  {
    slug: "api-security", key: "api", group: "pt", icon: "i-api",
    ptes: ["Intelligence Gathering", "Threat Modeling", "Vulnerability Analysis", "Exploitation", "Reporting"],
    en: {
      title: "API Security Test",
      short: "REST, GraphQL and SOAP testing aligned with the OWASP API Security Top 10.",
      lead: "APIs connect your web, mobile and partner integrations, and they often expose more data and functions than the interfaces built on top of them. We test every endpoint for authorisation, logic and data exposure flaws.",
      mode: "Remote, with API documentation and test accounts",
      appr: "Grey box with documentation (OpenAPI, Postman or GraphQL schema) and test accounts",
      std: "OWASP API Security Top 10, OWASP ASVS",
      scope: [
        ["Object-level authorisation", "Can a user read or change another user's records just by changing an ID?"],
        ["Function-level authorisation", "Can a regular user call admin or internal endpoints?"],
        ["Authentication & tokens", "JWT/OAuth implementation, token lifetime, signature validation and key handling."],
        ["Data exposure", "Responses that return more data than the client actually needs."],
        ["Resource limits", "Rate limiting, pagination and protection against abuse and enumeration."],
        ["Input handling", "Injection, mass assignment and GraphQL-specific issues such as introspection and batching."]
      ],
      method: [
        ["Inventory", "Build an endpoint list from documentation and observed traffic, including undocumented endpoints."],
        ["Role matrix", "Map which roles should access which endpoints and objects."],
        ["Authorisation testing", "Test every endpoint across roles and tenants for access control flaws."],
        ["Logic & input testing", "Test injection, mass assignment and business rule abuse."],
        ["Reporting", "Endpoint-level findings with request and response evidence."]
      ],
      find: [
        "Broken object-level authorisation (BOLA/IDOR)",
        "Admin endpoints reachable by regular users",
        "JWTs accepted with weak or no signature validation",
        "Responses containing other users' personal data",
        "No rate limiting on authentication or expensive endpoints",
        "Mass assignment allowing users to change their own role"
      ],
      when: [
        "You expose APIs to mobile apps, partners or customers",
        "You are moving to microservices or a new API gateway",
        "Before opening an API to third parties (e.g. open banking)",
        "After significant changes to authentication or authorisation"
      ],
      faq: [
        ["What do you need from us?", "API documentation or a Postman collection, a test environment and accounts for each role. Two accounts per role let us test cross-user access."],
        ["Do you test GraphQL?", "Yes. We cover GraphQL-specific risks such as introspection, query depth, batching and field-level authorisation."]
      ],
      extra: "Request/response evidence for every endpoint finding"
    },
    tr: {
      title: "API Güvenlik Testi",
      short: "OWASP API Security Top 10 ile uyumlu REST, GraphQL ve SOAP testleri.",
      lead: "API'ler web, mobil ve iş ortağı entegrasyonlarınızı birbirine bağlar ve çoğu zaman üzerlerine kurulan arayüzlerden daha fazla veri ve fonksiyon açığa çıkarır. Her uç noktayı yetkilendirme, mantık ve veri ifşası açısından test ederiz.",
      mode: "Uzaktan; API dokümantasyonu ve test hesaplarıyla",
      appr: "Dokümantasyonlu (OpenAPI, Postman veya GraphQL şeması) ve test hesaplı gri kutu",
      std: "OWASP API Security Top 10, OWASP ASVS",
      scope: [
        ["Nesne düzeyinde yetkilendirme", "Bir kullanıcı yalnızca bir ID'yi değiştirerek başka bir kullanıcının kayıtlarını okuyabiliyor veya değiştirebiliyor mu?"],
        ["Fonksiyon düzeyinde yetkilendirme", "Sıradan bir kullanıcı yönetici veya iç uç noktaları çağırabiliyor mu?"],
        ["Kimlik doğrulama ve token'lar", "JWT/OAuth uygulaması, token ömrü, imza doğrulama ve anahtar yönetimi."],
        ["Veri ifşası", "İstemcinin ihtiyacından fazla veri döndüren yanıtlar."],
        ["Kaynak sınırları", "Hız sınırlama, sayfalama ve kötüye kullanım ile numaralandırmaya karşı koruma."],
        ["Girdi işleme", "Enjeksiyon, toplu atama (mass assignment) ve introspection, batching gibi GraphQL'e özgü sorunlar."]
      ],
      method: [
        ["Envanter", "Dokümantasyondan ve gözlenen trafikten, belgelenmemiş olanlar dahil uç nokta listesi çıkarırız."],
        ["Rol matrisi", "Hangi rolün hangi uç noktaya ve nesneye erişmesi gerektiğini haritalarız."],
        ["Yetkilendirme testi", "Her uç noktayı roller ve kiracılar arasında erişim kontrolü hataları için test ederiz."],
        ["Mantık ve girdi testi", "Enjeksiyon, toplu atama ve iş kuralı istismarını test ederiz."],
        ["Raporlama", "İstek ve yanıt kanıtlarıyla uç nokta düzeyinde bulgular."]
      ],
      find: [
        "Nesne düzeyinde yetkilendirme hatası (BOLA/IDOR)",
        "Sıradan kullanıcıların erişebildiği yönetici uç noktaları",
        "Zayıf imza doğrulamasıyla ya da imzasız kabul edilen JWT'ler",
        "Başka kullanıcıların kişisel verilerini içeren yanıtlar",
        "Kimlik doğrulama veya maliyetli uç noktalarda hız sınırlaması olmaması",
        "Kullanıcının kendi rolünü değiştirmesine izin veren toplu atama"
      ],
      when: [
        "API'lerinizi mobil uygulamalara, iş ortaklarına veya müşterilere açıyorsanız",
        "Mikroservislere veya yeni bir API ağ geçidine geçiyorsanız",
        "Bir API'yi üçüncü taraflara açmadan önce (ör. açık bankacılık)",
        "Kimlik doğrulama veya yetkilendirmede önemli değişikliklerden sonra"
      ],
      faq: [
        ["Sizden neler gerekiyor?", "API dokümantasyonu veya Postman koleksiyonu, bir test ortamı ve her rol için hesaplar. Rol başına iki hesap, kullanıcılar arası erişimi test etmemizi sağlar."],
        ["GraphQL test ediyor musunuz?", "Evet. Introspection, sorgu derinliği, batching ve alan düzeyinde yetkilendirme gibi GraphQL'e özgü riskleri kapsıyoruz."]
      ],
      extra: "Her uç nokta bulgusu için istek/yanıt kanıtı"
    }
  },
  {
    slug: "cloud-security", key: "cld", group: "pt", icon: "i-cloud",
    ptes: ["Vulnerability Analysis", "Threat Modeling", "Exploitation", "Post-Exploitation", "Reporting"],
    en: {
      title: "Cloud Security Assessment",
      short: "Configuration and attack-path review for AWS, Azure and Google Cloud.",
      lead: "In the cloud, a single misconfigured permission can expose everything. We review your cloud accounts the way an attacker with a leaked key would, and show which paths lead to your most sensitive resources.",
      mode: "Remote, with read-only access to your cloud accounts",
      appr: "Read-only audit access plus attack simulation from agreed starting points",
      std: "CIS Benchmarks, cloud provider best practices, MITRE ATT&CK (Cloud)",
      scope: [
        ["Identity & access", "IAM users, roles, policies and the privilege escalation paths between them."],
        ["Storage", "Public or overly permissive buckets, blobs and snapshots."],
        ["Network", "Security groups, exposed management ports and connectivity between environments."],
        ["Compute & containers", "Virtual machines, Kubernetes clusters, container images and serverless functions."],
        ["Secrets & keys", "Exposed access keys, secrets in code or environment variables, and key management."],
        ["Logging & detection", "Whether audit logs and alerts would actually catch an attacker."]
      ],
      method: [
        ["Configuration review", "Assess accounts against CIS benchmarks and provider best practices."],
        ["Attack path analysis", "Map how identities and resources connect to find escalation paths."],
        ["Simulation", "From an agreed starting point (e.g. a leaked developer key), attempt to reach critical assets."],
        ["Detection check", "Verify whether your monitoring detected the simulated activity."],
        ["Reporting", "Prioritised findings with remediation that fits infrastructure-as-code workflows."]
      ],
      find: [
        "Storage buckets or snapshots readable by anyone",
        "Over-privileged IAM roles enabling account takeover",
        "Long-lived access keys that are never rotated",
        "Management ports (SSH/RDP) open to the internet",
        "Secrets stored in plain text in functions or pipelines",
        "Logging disabled in some regions or services"
      ],
      when: [
        "You are migrating workloads to the cloud",
        "You run many accounts or subscriptions across teams",
        "After a security incident involving cloud credentials",
        "Before a compliance audit (ISO 27001, PCI DSS, SOC 2)"
      ],
      faq: [
        ["Does our cloud provider allow testing?", "AWS, Azure and Google Cloud allow customers to test their own resources within their published policies. We follow these rules and confirm scope with you."],
        ["Will you change anything in our environment?", "The configuration review is read-only. Any simulation step that creates or changes resources is agreed in advance and cleaned up afterwards."]
      ],
      extra: "Attack path map from the starting identity to critical resources"
    },
    tr: {
      title: "Bulut Güvenlik Değerlendirmesi",
      short: "AWS, Azure ve Google Cloud için yapılandırma ve saldırı yolu incelemesi.",
      lead: "Bulutta tek bir hatalı yetki her şeyi açığa çıkarabilir. Bulut hesaplarınızı sızmış bir anahtara sahip bir saldırganın gözüyle inceler, hangi yolların en hassas kaynaklarınıza çıktığını gösteririz.",
      mode: "Uzaktan; bulut hesaplarınıza salt okunur erişimle",
      appr: "Salt okunur denetim erişimi ve kararlaştırılan başlangıç noktalarından saldırı simülasyonu",
      std: "CIS Benchmarks, bulut sağlayıcı en iyi uygulamaları, MITRE ATT&CK (Cloud)",
      scope: [
        ["Kimlik ve erişim", "IAM kullanıcıları, rolleri, politikaları ve aralarındaki yetki yükseltme yolları."],
        ["Depolama", "Herkese açık veya gereğinden geniş yetkili bucket, blob ve snapshot'lar."],
        ["Ağ", "Güvenlik grupları, açık yönetim portları ve ortamlar arası bağlantılar."],
        ["Sunucu ve konteynerler", "Sanal makineler, Kubernetes kümeleri, konteyner imajları ve sunucusuz fonksiyonlar."],
        ["Gizli bilgiler ve anahtarlar", "Açığa çıkmış erişim anahtarları, kodda veya ortam değişkenlerinde gizli bilgiler ve anahtar yönetimi."],
        ["Loglama ve tespit", "Denetim loglarının ve alarmların bir saldırganı gerçekten yakalayıp yakalamayacağı."]
      ],
      method: [
        ["Yapılandırma incelemesi", "Hesapları CIS kriterlerine ve sağlayıcı en iyi uygulamalarına göre değerlendiririz."],
        ["Saldırı yolu analizi", "Kimliklerin ve kaynakların nasıl bağlandığını haritalayarak yetki yükseltme yollarını buluruz."],
        ["Simülasyon", "Kararlaştırılan bir başlangıç noktasından (ör. sızmış bir geliştirici anahtarı) kritik varlıklara ulaşmayı deneriz."],
        ["Tespit kontrolü", "Simüle edilen aktivitenin izleme sistemlerinizce fark edilip edilmediğini doğrularız."],
        ["Raporlama", "Kod olarak altyapı (IaC) süreçlerine uygun çözümler içeren önceliklendirilmiş bulgular."]
      ],
      find: [
        "Herkes tarafından okunabilen depolama alanları veya snapshot'lar",
        "Hesap ele geçirmeye imkân tanıyan aşırı yetkili IAM rolleri",
        "Hiç döndürülmeyen uzun ömürlü erişim anahtarları",
        "İnternete açık yönetim portları (SSH/RDP)",
        "Fonksiyonlarda veya pipeline'larda düz metin saklanan gizli bilgiler",
        "Bazı bölge veya servislerde kapalı loglama"
      ],
      when: [
        "İş yüklerinizi buluta taşırken",
        "Farklı ekiplerin kullandığı çok sayıda hesap veya aboneliğiniz varsa",
        "Bulut kimlik bilgileriyle ilgili bir güvenlik olayından sonra",
        "Bir uyumluluk denetiminden önce (ISO 27001, PCI DSS, SOC 2)"
      ],
      faq: [
        ["Bulut sağlayıcımız teste izin veriyor mu?", "AWS, Azure ve Google Cloud, müşterilerin kendi kaynaklarını yayımlanmış politikaları çerçevesinde test etmesine izin verir. Bu kurallara uyar, kapsamı sizinle netleştiririz."],
        ["Ortamımızda bir şey değiştirecek misiniz?", "Yapılandırma incelemesi salt okunurdur. Kaynak oluşturan veya değiştiren her simülasyon adımı önceden onaylanır ve sonrasında temizlenir."]
      ],
      extra: "Başlangıç kimliğinden kritik kaynaklara saldırı yolu haritası"
    }
  },
  {
    slug: "wireless-network", key: "wif", group: "pt", icon: "i-wifi",
    ptes: ["Intelligence Gathering", "Vulnerability Analysis", "Exploitation", "Post-Exploitation", "Reporting"],
    en: {
      title: "Wireless Network Penetration Test",
      short: "Tests whether someone in your car park can get onto your corporate network over Wi-Fi.",
      lead: "Your wireless signal does not stop at the office walls. Anyone within range can attack it, with nothing more than a laptop and an antenna. We test your Wi-Fi the way a nearby attacker would: from capturing handshakes and impersonating your access points to reaching internal systems from the guest network.",
      mode: "On site, at your offices, branches or stores",
      appr: "On site, from outside and inside the building (black and grey box)",
      std: "PTES, OWASP WSTG (Wi-Fi), NIST SP 800-153",
      scope: [
        ["Wireless discovery", "All SSIDs, access points, encryption types and signal leakage outside your premises."],
        ["WPA2/WPA3-Personal", "Handshake and PMKID capture and offline cracking of pre-shared keys."],
        ["WPA2/WPA3-Enterprise", "Rogue access point (evil twin) attacks on 802.1X/EAP to capture domain credentials."],
        ["Guest network isolation", "Whether guest and IoT networks can reach corporate systems."],
        ["Rogue access points", "Unauthorised devices plugged into your network that create hidden entry points."],
        ["Client attacks", "Whether laptops and phones auto-connect to fake networks and leak credentials."]
      ],
      method: [
        ["Survey", "Map every wireless network, access point and client seen in and around your premises."],
        ["Analysis", "Identify weak encryption, authentication and configuration for each network in scope."],
        ["Attack", "Capture and crack keys, run evil twin attacks and test client behaviour."],
        ["Pivot", "From any network we join, check what corporate systems and data are reachable."],
        ["Reporting", "Document each path with evidence, a coverage map and prioritised fixes."]
      ],
      find: [
        "Weak or guessable pre-shared keys on corporate or staff networks",
        "802.1X clients that do not validate the server certificate",
        "Guest network with access to internal servers",
        "Legacy WEP/WPA or WPS enabled on access points",
        "Rogue or forgotten access points connected to the LAN",
        "Signal leaking far beyond the building into public areas"
      ],
      when: [
        "You run corporate Wi-Fi in offices, branches or stores",
        "After installing or replacing your wireless infrastructure",
        "Card data or other sensitive systems are near wireless networks (e.g. PCI DSS 11.2)",
        "You offer guest Wi-Fi to visitors or customers"
      ],
      faq: [
        ["Will users lose their connection during the test?", "Deauthentication attacks briefly disconnect clients, so we only use them in agreed windows and on agreed networks. Everything else is passive or affects only our own test devices."],
        ["Can you test several branches?", "Yes. We usually test a representative set of locations in depth and run a lighter survey at the others to confirm the same configuration is used."]
      ],
      extra: "Wireless coverage and signal leakage map"
    },
    tr: {
      title: "Kablosuz Ağ Sızma Testi",
      short: "Otoparkınızdaki birinin Wi-Fi üzerinden kurumsal ağınıza girip giremeyeceğini test eder.",
      lead: "Kablosuz sinyaliniz ofis duvarlarında durmaz. Menzildeki herkes, yalnızca bir dizüstü bilgisayar ve antenle ona saldırabilir. Wi-Fi ağlarınızı yakındaki bir saldırgan gibi test ederiz: el sıkışma yakalamaktan erişim noktalarınızı taklit etmeye, misafir ağından iç sistemlere ulaşmaya kadar.",
      mode: "Yerinde; ofis, şube veya mağazalarınızda",
      appr: "Yerinde, binanın dışından ve içinden (siyah ve gri kutu)",
      std: "PTES, OWASP WSTG (Wi-Fi), NIST SP 800-153",
      scope: [
        ["Kablosuz keşif", "Tüm SSID'ler, erişim noktaları, şifreleme türleri ve bina dışına taşan sinyal."],
        ["WPA2/WPA3-Personal", "El sıkışma ve PMKID yakalama, ön paylaşımlı anahtarların çevrimdışı kırılması."],
        ["WPA2/WPA3-Enterprise", "Etki alanı kimlik bilgilerini yakalamak için 802.1X/EAP'ye karşı sahte erişim noktası (evil twin) saldırıları."],
        ["Misafir ağı izolasyonu", "Misafir ve IoT ağlarının kurumsal sistemlere erişip erişemediği."],
        ["İzinsiz erişim noktaları", "Ağınıza bağlanmış, gizli giriş noktası oluşturan yetkisiz cihazlar."],
        ["İstemci saldırıları", "Dizüstü bilgisayar ve telefonların sahte ağlara otomatik bağlanıp kimlik bilgisi sızdırıp sızdırmadığı."]
      ],
      method: [
        ["Keşif", "Binanızda ve çevresinde görülen tüm kablosuz ağları, erişim noktalarını ve istemcileri çıkarırız."],
        ["Analiz", "Kapsamdaki her ağ için zayıf şifreleme, kimlik doğrulama ve yapılandırmaları belirleriz."],
        ["Saldırı", "Anahtarları yakalar ve kırar, evil twin saldırıları yapar, istemci davranışını test ederiz."],
        ["Ağa sıçrama", "Bağlandığımız her ağdan hangi kurumsal sistem ve verilere ulaşılabildiğini kontrol ederiz."],
        ["Raporlama", "Her yolu kanıtlarıyla, kapsama haritasıyla ve önceliklendirilmiş çözümlerle belgeleriz."]
      ],
      find: [
        "Kurumsal veya personel ağlarında zayıf ya da tahmin edilebilir ön paylaşımlı anahtarlar",
        "Sunucu sertifikasını doğrulamayan 802.1X istemcileri",
        "İç sunuculara erişebilen misafir ağı",
        "Erişim noktalarında açık eski WEP/WPA veya WPS",
        "Yerel ağa bağlı izinsiz ya da unutulmuş erişim noktaları",
        "Binanın çok dışına, ortak alanlara taşan sinyal"
      ],
      when: [
        "Ofis, şube veya mağazalarınızda kurumsal Wi-Fi kullanıyorsanız",
        "Kablosuz altyapınızı kurduktan veya yeniledikten sonra",
        "Kart verisi veya diğer hassas sistemler kablosuz ağlara yakınsa (ör. PCI DSS 11.2)",
        "Ziyaretçi veya müşterilerinize misafir Wi-Fi sunuyorsanız"
      ],
      faq: [
        ["Test sırasında kullanıcıların bağlantısı kopar mı?", "Bağlantı koparma (deauthentication) saldırıları istemcileri kısa süreliğine düşürür; bu yüzden yalnızca kararlaştırılan zaman ve ağlarda kullanırız. Diğer tüm adımlar pasiftir veya yalnızca kendi test cihazlarımızı etkiler."],
        ["Birden fazla şubeyi test edebilir misiniz?", "Evet. Genellikle temsili lokasyonları derinlemesine test eder, diğerlerinde aynı yapılandırmanın kullanıldığını doğrulamak için daha hafif bir keşif yaparız."]
      ],
      extra: "Kablosuz kapsama ve sinyal taşma haritası"
    }
  },
  {
    slug: "dos-ddos", key: "dos", group: "pt", icon: "i-bolt",
    ptes: ["Pre-engagement Interactions", "Threat Modeling", "Exploitation", "Exploitation", "Reporting"],
    en: {
      title: "DoS / DDoS Resilience Test",
      short: "Controlled load and attack simulations that show how long your services stay up under attack.",
      lead: "A denial-of-service attack does not need to break in to hurt you: it only needs to take you offline. We run controlled, pre-approved attack simulations against your internet-facing services to show whether your DDoS protection, network and applications hold up, and where they give way first.",
      mode: "Remote, from controlled test infrastructure in an agreed time window",
      appr: "Controlled simulation in an agreed window, coordinated with your ISP and DDoS provider",
      std: "PTES, NIST SP 800-115, MITRE ATT&CK (T1498, T1499)",
      scope: [
        ["Volumetric attacks", "UDP and ICMP floods that test bandwidth and upstream scrubbing capacity."],
        ["Protocol attacks", "SYN, ACK and fragmentation floods aimed at firewalls, load balancers and state tables."],
        ["Application-layer attacks", "HTTP floods, slow requests (Slowloris, R.U.D.Y.) and heavy queries against web apps and APIs."],
        ["DDoS protection", "Whether your CDN, WAF or scrubbing service detects and mitigates attacks, and how quickly."],
        ["Single points of failure", "DNS, origin IP exposure and dependencies that bypass your protection."],
        ["Detection & response", "How fast your team and providers notice the attack and act on it."]
      ],
      method: [
        ["Rules of engagement", "Agree targets, maximum load, time window and stop conditions in writing, and notify your ISP and providers."],
        ["Threat modelling", "Pick the attack types that matter for your architecture and business."],
        ["Gradual ramp-up", "Increase load step by step while monitoring your services together with your team."],
        ["Bypass attempts", "Test origin exposure and application-layer attacks that volumetric protection misses."],
        ["Reporting", "Document breaking points, mitigation times and concrete hardening steps."]
      ],
      find: [
        "Origin server IP exposed, so attacks bypass the CDN or scrubbing service",
        "No rate limiting on login, search or other expensive endpoints",
        "Firewall or load balancer state tables exhausted by protocol floods",
        "DDoS protection that is configured but not tuned or switched on",
        "Single DNS provider with no redundancy",
        "No runbook or contact list for an ongoing attack"
      ],
      when: [
        "Your revenue or customers depend on online services staying up",
        "After deploying or changing a DDoS protection service",
        "Your sector regulator requires resilience testing (e.g. BDDK, DORA)",
        "Before a campaign, launch or period of expected high traffic"
      ],
      faq: [
        ["Will this take our services down?", "The goal is to find your limits safely. We increase load gradually, monitor together with your team and stop immediately at the agreed threshold or on your request."],
        ["Do we need permission from our providers?", "Yes. Hosting, cloud and ISP providers usually require advance notice. We prepare the notification and coordinate the timing with them."]
      ],
      extra: "Load–impact graphs showing each service's breaking point"
    },
    tr: {
      title: "DoS / DDoS Dayanıklılık Testi",
      short: "Servislerinizin saldırı altında ne kadar ayakta kaldığını gösteren kontrollü yük ve saldırı simülasyonları.",
      lead: "Hizmet dışı bırakma saldırısının size zarar vermek için içeri sızması gerekmez; sizi çevrimdışı bırakması yeter. İnternete açık servislerinize önceden onaylanmış, kontrollü saldırı simülasyonları uygular; DDoS korumanızın, ağınızın ve uygulamalarınızın dayanıp dayanmadığını ve ilk nerede çöktüğünü gösteririz.",
      mode: "Uzaktan; kontrollü test altyapısından, kararlaştırılan zaman penceresinde",
      appr: "Kararlaştırılan zaman penceresinde, internet servis sağlayıcınız ve DDoS sağlayıcınızla koordineli kontrollü simülasyon",
      std: "PTES, NIST SP 800-115, MITRE ATT&CK (T1498, T1499)",
      scope: [
        ["Hacim tabanlı saldırılar", "Bant genişliğini ve üst katman temizleme kapasitesini test eden UDP ve ICMP saldırıları."],
        ["Protokol saldırıları", "Güvenlik duvarı, yük dengeleyici ve durum tablolarını hedef alan SYN, ACK ve parçalama saldırıları."],
        ["Uygulama katmanı saldırıları", "Web uygulamaları ve API'lere karşı HTTP flood, yavaş istekler (Slowloris, R.U.D.Y.) ve ağır sorgular."],
        ["DDoS koruması", "CDN, WAF veya temizleme servisinizin saldırıyı ne kadar hızlı tespit edip engellediği."],
        ["Tek hata noktaları", "DNS, kaynak sunucu IP'sinin açığa çıkması ve korumayı atlatan bağımlılıklar."],
        ["Tespit ve müdahale", "Ekibinizin ve sağlayıcılarınızın saldırıyı ne kadar hızlı fark edip harekete geçtiği."]
      ],
      method: [
        ["Test kuralları", "Hedefleri, azami yükü, zaman penceresini ve durdurma koşullarını yazılı olarak belirler; servis sağlayıcılarınızı bilgilendiririz."],
        ["Tehdit modelleme", "Mimariniz ve işiniz için önemli olan saldırı türlerini seçeriz."],
        ["Kademeli artış", "Servislerinizi ekibinizle birlikte izlerken yükü adım adım artırırız."],
        ["Atlatma denemeleri", "Kaynak sunucu maruziyetini ve hacim korumasının kaçırdığı uygulama katmanı saldırılarını test ederiz."],
        ["Raporlama", "Kırılma noktalarını, engelleme sürelerini ve somut sıkılaştırma adımlarını belgeleriz."]
      ],
      find: [
        "Açığa çıkmış kaynak sunucu IP'si; saldırılar CDN veya temizleme servisini atlatıyor",
        "Giriş, arama gibi maliyetli uç noktalarda istek sınırlaması olmaması",
        "Protokol saldırılarıyla dolan güvenlik duvarı veya yük dengeleyici durum tabloları",
        "Yapılandırılmış ama ayarlanmamış ya da etkinleştirilmemiş DDoS koruması",
        "Yedeği olmayan tek DNS sağlayıcısı",
        "Süren bir saldırı için müdahale planı veya iletişim listesi olmaması"
      ],
      when: [
        "Geliriniz veya müşterileriniz çevrimiçi servislerinizin ayakta kalmasına bağlıysa",
        "Bir DDoS koruma servisini devreye aldıktan veya değiştirdikten sonra",
        "Sektör düzenleyiciniz dayanıklılık testi istiyorsa (ör. BDDK, DORA)",
        "Yoğun trafik beklenen bir kampanya, lansman veya dönem öncesinde"
      ],
      faq: [
        ["Bu test servislerimizi durdurur mu?", "Amaç sınırlarınızı güvenle bulmaktır. Yükü kademeli artırır, ekibinizle birlikte izler, kararlaştırılan eşikte veya sizin talebinizle anında dururuz."],
        ["Sağlayıcılarımızdan izin almamız gerekir mi?", "Evet. Barındırma, bulut ve internet servis sağlayıcıları genellikle önceden bildirim ister. Bildirimi hazırlar, zamanlamayı onlarla birlikte koordine ederiz."]
      ],
      extra: "Her servisin kırılma noktasını gösteren yük–etki grafikleri"
    }
  },
  {
    slug: "phishing-simulation", key: "ph", group: "se", icon: "i-mail",
    en: {
      title: "Phishing Simulation",
      short: "Realistic email campaigns that measure click, credential-submission and reporting rates.",
      lead: "Most breaches still start with an email. Our phishing simulations show how your employees respond to realistic attacks, and turn the results into targeted awareness that actually changes behaviour.",
      mode: "Remote email campaigns, no installation on your side",
      appr: "Scenario-based campaigns tailored to your organisation",
      std: "MITRE ATT&CK (T1566), NIST SP 800-50",
      scope: [
        ["Scenario design", "Pretexts based on your brand, tools and current threats, approved by you."],
        ["Landing pages", "Credential and file download pages that safely record actions without storing real passwords."],
        ["Delivery testing", "Whether your email gateway and filters stop or flag the messages."],
        ["Behaviour metrics", "Opens, clicks, submitted credentials, opened attachments and reports to IT."],
        ["Segmentation", "Results by department, location or role, so training can be targeted."],
        ["Awareness follow-up", "Instant education pages and summary training after the campaign."]
      ],
      method: [
        ["Planning", "Agree on goals, target groups, timing and escalation contacts."],
        ["Scenario approval", "Prepare emails and landing pages and get your sign-off."],
        ["Launch", "Send in waves to avoid suspicion and monitor in real time."],
        ["Analysis", "Measure behaviour per group and identify risky patterns."],
        ["Awareness & report", "Share results with management and deliver targeted training."]
      ],
      find: [
        "High click rates on urgent HR- or IT-themed emails",
        "Credentials submitted on look-alike login pages",
        "Few employees reporting suspicious emails to IT",
        "Email gateway allowing spoofed or look-alike domains",
        "No clear process for reporting phishing",
        "The same users failing repeated campaigns"
      ],
      when: [
        "You want a baseline of employee awareness",
        "Your awareness programme needs measurable results",
        "Before and after a security awareness training",
        "Regulations or audits require social engineering tests"
      ],
      faq: [
        ["Is personal employee data shared?", "Results are reported in line with KVKK/GDPR. By default we report at group level; individual results are shared only if you request it and it is lawful."],
        ["Do we need to warn employees?", "Usually only management and IT security are informed, so results stay realistic. We agree the communication plan with you."]
      ],
      extra: "Department-level metrics and awareness material"
    },
    tr: {
      title: "Oltalama (Phishing) Simülasyonu",
      short: "Tıklama, kimlik bilgisi girme ve bildirme oranlarını ölçen gerçekçi e-posta kampanyaları.",
      lead: "İhlallerin çoğu hâlâ bir e-postayla başlıyor. Oltalama simülasyonlarımız çalışanlarınızın gerçekçi saldırılara nasıl tepki verdiğini gösterir; sonuçları davranışı gerçekten değiştiren hedefli farkındalık çalışmalarına dönüştürür.",
      mode: "E-posta üzerinden uzaktan kampanyalar; sizin tarafınızda kurulum gerekmez",
      appr: "Kurumunuza özel, senaryo tabanlı kampanyalar",
      std: "MITRE ATT&CK (T1566), NIST SP 800-50",
      scope: [
        ["Senaryo tasarımı", "Markanıza, kullandığınız araçlara ve güncel tehditlere dayanan, sizin onayladığınız senaryolar."],
        ["Açılış sayfaları", "Gerçek parolaları saklamadan eylemleri güvenle kaydeden giriş ve dosya indirme sayfaları."],
        ["İletim testi", "E-posta ağ geçidinizin ve filtrelerinizin mesajları durdurup durdurmadığı veya işaretleyip işaretlemediği."],
        ["Davranış metrikleri", "Açılma, tıklama, girilen kimlik bilgisi, açılan ek ve BT'ye bildirim oranları."],
        ["Segmentasyon", "Eğitimi hedefleyebilmeniz için departman, lokasyon veya role göre sonuçlar."],
        ["Farkındalık takibi", "Anlık bilgilendirme sayfaları ve kampanya sonrası özet eğitim."]
      ],
      method: [
        ["Planlama", "Hedefleri, hedef grupları, zamanlamayı ve eskalasyon kişilerini belirleriz."],
        ["Senaryo onayı", "E-postaları ve açılış sayfalarını hazırlar, onayınızı alırız."],
        ["Gönderim", "Şüphe uyandırmamak için dalgalar halinde gönderir, anlık izleriz."],
        ["Analiz", "Grup bazında davranışı ölçer, riskli örüntüleri belirleriz."],
        ["Farkındalık ve rapor", "Sonuçları yönetimle paylaşır, hedefli eğitim veririz."]
      ],
      find: [
        "Acil İK veya BT temalı e-postalarda yüksek tıklama oranı",
        "Benzer görünümlü giriş sayfalarına girilen kimlik bilgileri",
        "Şüpheli e-postaları BT'ye bildiren az sayıda çalışan",
        "Sahte veya benzer alan adlarına izin veren e-posta ağ geçidi",
        "Oltalama bildirimi için net bir süreç olmaması",
        "Tekrarlanan kampanyalarda aynı kullanıcıların düşmesi"
      ],
      when: [
        "Çalışan farkındalığının başlangıç seviyesini görmek istediğinizde",
        "Farkındalık programınız ölçülebilir sonuçlara ihtiyaç duyduğunda",
        "Bir güvenlik farkındalık eğitiminden önce ve sonra",
        "Mevzuat veya denetimler sosyal mühendislik testi istediğinde"
      ],
      faq: [
        ["Çalışanların kişisel verileri paylaşılıyor mu?", "Sonuçlar KVKK/GDPR'a uygun raporlanır. Varsayılan olarak grup düzeyinde raporlarız; bireysel sonuçlar yalnızca talep etmeniz ve hukuken uygun olması halinde paylaşılır."],
        ["Çalışanları önceden uyarmalı mıyız?", "Sonuçların gerçekçi olması için genellikle yalnızca yönetim ve BT güvenlik ekibi bilgilendirilir. İletişim planını sizinle birlikte belirleriz."]
      ],
      extra: "Departman bazında metrikler ve farkındalık materyali"
    }
  },
  {
    slug: "spear-phishing", key: "sp", group: "se", icon: "i-hook",
    en: {
      title: "Spear Phishing Assessment",
      short: "Targeted campaigns against high-value roles, built from open-source intelligence.",
      lead: "Attackers research their targets. Executives, finance teams and IT administrators receive messages crafted just for them. We simulate these targeted attacks to test both your people and the processes around them.",
      mode: "Remote: open-source research and targeted emails",
      appr: "OSINT-driven, small and highly targeted groups",
      std: "MITRE ATT&CK (T1566, T1598), PTES intelligence gathering",
      scope: [
        ["OSINT research", "Public information about your organisation and target roles: social media, leaks and suppliers."],
        ["Tailored pretexts", "Messages that reference real projects, partners or events relevant to each target."],
        ["Executive scenarios", "CEO fraud, invoice fraud and urgent payment requests to finance teams."],
        ["Credential & MFA attacks", "Pages that test whether MFA codes or approvals can be phished, within agreed limits."],
        ["Multi-channel", "Email combined with LinkedIn, SMS or phone follow-ups, when approved."],
        ["Process testing", "Whether payment and approval procedures stop a convincing request."]
      ],
      method: [
        ["Target selection", "Agree on the roles and individuals in scope with you."],
        ["Intelligence gathering", "Collect and analyse public information about targets and the organisation."],
        ["Scenario crafting", "Write personalised pretexts and get your approval."],
        ["Execution", "Run the campaign carefully, monitoring responses in real time."],
        ["Debrief", "Explain how each attack was built and how to reduce exposure."]
      ],
      find: [
        "Too much organisational detail available publicly",
        "Finance processes that accept payment changes by email alone",
        "Executives' personal accounts linked to their corporate identity",
        "MFA approvals or codes given away under pressure",
        "Look-alike domains that are not monitored or blocked",
        "Supplier details that enable convincing invoice fraud"
      ],
      when: [
        "You want to test your most targeted employees",
        "Your finance team handles high-value payments",
        "After an attempted CEO or invoice fraud",
        "To measure the value of executive awareness training"
      ],
      faq: [
        ["How do you protect the privacy of targets?", "OSINT is limited to information relevant to the test, stored securely and deleted after the engagement. The scope is approved in writing."],
        ["Will you contact people outside our company?", "No. We only target the people and channels you approve, and never impersonate real third parties without explicit permission."]
      ],
      extra: "OSINT exposure summary for the targeted roles"
    },
    tr: {
      title: "Hedefli Oltalama (Spear Phishing)",
      short: "Açık kaynak istihbaratıyla hazırlanan, kritik rollere yönelik hedefli kampanyalar.",
      lead: "Saldırganlar hedeflerini araştırır. Yöneticiler, finans ekipleri ve sistem yöneticileri yalnızca kendileri için hazırlanmış mesajlar alır. Bu hedefli saldırıları simüle ederek hem çalışanlarınızı hem de etraflarındaki süreçleri test ederiz.",
      mode: "Uzaktan: açık kaynak araştırması ve hedefli e-postalar",
      appr: "OSINT odaklı, küçük ve yüksek hedefli gruplar",
      std: "MITRE ATT&CK (T1566, T1598), PTES istihbarat toplama",
      scope: [
        ["OSINT araştırması", "Kurumunuz ve hedef roller hakkında açık bilgiler: sosyal medya, sızıntılar ve tedarikçiler."],
        ["Kişiye özel senaryolar", "Her hedefle ilgili gerçek projelere, iş ortaklarına veya etkinliklere atıf yapan mesajlar."],
        ["Yönetici senaryoları", "CEO dolandırıcılığı, sahte fatura ve finans ekiplerine acil ödeme talepleri."],
        ["Kimlik bilgisi ve MFA saldırıları", "Kararlaştırılan sınırlar içinde MFA kodlarının veya onaylarının oltalanıp oltalanamayacağını test eden sayfalar."],
        ["Çok kanallı", "Onaylanması halinde e-postanın LinkedIn, SMS veya telefon takibiyle birleştirilmesi."],
        ["Süreç testi", "Ödeme ve onay prosedürlerinin ikna edici bir talebi durdurup durdurmadığı."]
      ],
      method: [
        ["Hedef seçimi", "Kapsamdaki rolleri ve kişileri sizinle birlikte belirleriz."],
        ["İstihbarat toplama", "Hedefler ve kurum hakkındaki açık bilgileri toplar ve analiz ederiz."],
        ["Senaryo hazırlama", "Kişiselleştirilmiş senaryolar yazar, onayınızı alırız."],
        ["Uygulama", "Kampanyayı dikkatle yürütür, yanıtları anlık izleriz."],
        ["Değerlendirme", "Her saldırının nasıl kurulduğunu ve maruziyetin nasıl azaltılacağını anlatırız."]
      ],
      find: [
        "Kamuya açık çok fazla kurumsal detay",
        "Yalnızca e-postayla ödeme bilgisi değişikliğini kabul eden finans süreçleri",
        "Kurumsal kimlikle ilişkilendirilmiş yöneticilerin kişisel hesapları",
        "Baskı altında verilen MFA onayları veya kodları",
        "İzlenmeyen veya engellenmeyen benzer alan adları",
        "İkna edici fatura dolandırıcılığına imkân veren tedarikçi bilgileri"
      ],
      when: [
        "En çok hedef alınan çalışanlarınızı test etmek istediğinizde",
        "Finans ekibiniz yüksek tutarlı ödemeler yönetiyorsa",
        "Bir CEO veya fatura dolandırıcılığı girişiminden sonra",
        "Yönetici farkındalık eğitiminin etkisini ölçmek için"
      ],
      faq: [
        ["Hedeflerin mahremiyetini nasıl koruyorsunuz?", "OSINT yalnızca testle ilgili bilgilerle sınırlıdır, güvenli saklanır ve proje sonunda silinir. Kapsam yazılı olarak onaylanır."],
        ["Şirket dışındaki kişilerle iletişime geçecek misiniz?", "Hayır. Yalnızca onayladığınız kişileri ve kanalları hedefleriz; açık izin olmadan gerçek üçüncü tarafları asla taklit etmeyiz."]
      ],
      extra: "Hedef roller için OSINT maruziyet özeti"
    }
  },
  {
    slug: "vishing", key: "vi", group: "se", icon: "i-phone",
    en: {
      title: "Vishing & Pretexting Assessment",
      short: "Phone and in-person scenarios that test help desk and verification procedures.",
      lead: "A confident voice on the phone can bypass the strongest technical controls. We test whether your help desk, call centre and staff follow verification procedures when someone asks for a password reset, access or information.",
      mode: "Remote by phone; on site for optional physical scenarios",
      appr: "Scripted phone scenarios; on-site physical scenarios optional",
      std: "MITRE ATT&CK (T1598), PTES",
      scope: [
        ["Help desk", "Password resets, MFA resets and account unlocks requested by an impersonated employee."],
        ["Call centre", "Customer identity verification and disclosure of customer information."],
        ["Employee calls", "Calls posing as IT support to obtain credentials or get remote tools installed."],
        ["SMS & messaging", "Smishing and messaging-app scenarios, when approved."],
        ["Physical access (optional)", "Tailgating, visitor procedures and access to restricted areas."],
        ["Procedure review", "Comparing what actually happened with your documented verification procedures."]
      ],
      method: [
        ["Procedure review", "Understand your verification and escalation procedures."],
        ["Scenario scripts", "Prepare realistic pretexts and caller identities for your approval."],
        ["Execution", "Make the calls (recorded only if lawful and agreed) and document every response."],
        ["Analysis", "Identify where procedures failed and where they worked well."],
        ["Training", "Practical recommendations and short training for front-line teams."]
      ],
      find: [
        "Password or MFA resets granted without proper verification",
        "Customer information disclosed to unverified callers",
        "Staff installing remote access tools on request",
        "Verification based only on easily found information",
        "No escalation path for suspicious calls",
        "Visitors able to enter restricted areas unescorted"
      ],
      when: [
        "Your help desk handles password and MFA resets",
        "You run a call centre that verifies customer identity",
        "After introducing new verification procedures",
        "To complement email phishing simulations"
      ],
      faq: [
        ["Are calls recorded?", "Only where it is lawful and agreed in writing. Otherwise we keep detailed notes of each interaction."],
        ["Do you run physical tests?", "Yes, optionally. Physical scenarios require a signed authorisation letter that testers carry during the test."]
      ],
      extra: "Recommendations to strengthen verification procedures"
    },
    tr: {
      title: "Vishing ve Senaryo Tabanlı Testler",
      short: "Yardım masası ve kimlik doğrulama süreçlerini test eden telefon ve yüz yüze senaryolar.",
      lead: "Telefondaki kendinden emin bir ses en güçlü teknik kontrolleri bile aşabilir. Biri parola sıfırlama, erişim veya bilgi istediğinde yardım masanızın, çağrı merkezinizin ve çalışanlarınızın doğrulama prosedürlerine uyup uymadığını test ederiz.",
      mode: "Telefonla uzaktan; isteğe bağlı fiziksel senaryolarda yerinde",
      appr: "Senaryolu telefon görüşmeleri; yerinde fiziksel senaryolar isteğe bağlı",
      std: "MITRE ATT&CK (T1598), PTES",
      scope: [
        ["Yardım masası", "Taklit edilen bir çalışan adına istenen parola sıfırlama, MFA sıfırlama ve hesap kilidi açma."],
        ["Çağrı merkezi", "Müşteri kimlik doğrulaması ve müşteri bilgilerinin paylaşılması."],
        ["Çalışan aramaları", "Kimlik bilgisi almak veya uzaktan erişim aracı kurdurmak için BT desteği gibi davranan aramalar."],
        ["SMS ve mesajlaşma", "Onaylanması halinde smishing ve mesajlaşma uygulaması senaryoları."],
        ["Fiziksel erişim (isteğe bağlı)", "Arkadan geçme (tailgating), ziyaretçi prosedürleri ve kısıtlı alanlara erişim."],
        ["Prosedür incelemesi", "Yaşananların yazılı doğrulama prosedürlerinizle karşılaştırılması."]
      ],
      method: [
        ["Prosedür incelemesi", "Doğrulama ve eskalasyon prosedürlerinizi anlarız."],
        ["Senaryo metinleri", "Gerçekçi senaryolar ve arayan kimlikleri hazırlar, onayınıza sunarız."],
        ["Uygulama", "Aramaları yapar (yalnızca hukuken uygun ve onaylıysa kaydederiz), her yanıtı belgeleriz."],
        ["Analiz", "Prosedürlerin nerede başarısız olduğunu, nerede iyi çalıştığını belirleriz."],
        ["Eğitim", "Ön saftaki ekipler için pratik öneriler ve kısa eğitimler."]
      ],
      find: [
        "Yeterli doğrulama yapılmadan verilen parola veya MFA sıfırlamaları",
        "Doğrulanmamış arayanlara paylaşılan müşteri bilgileri",
        "Talep üzerine uzaktan erişim aracı kuran çalışanlar",
        "Yalnızca kolay bulunabilen bilgilere dayanan doğrulama",
        "Şüpheli aramalar için eskalasyon yolu olmaması",
        "Refakatsiz olarak kısıtlı alanlara girebilen ziyaretçiler"
      ],
      when: [
        "Yardım masanız parola ve MFA sıfırlamalarını yönetiyorsa",
        "Müşteri kimliğini doğrulayan bir çağrı merkeziniz varsa",
        "Yeni doğrulama prosedürleri devreye aldıktan sonra",
        "E-posta oltalama simülasyonlarını tamamlamak için"
      ],
      faq: [
        ["Aramalar kaydediliyor mu?", "Yalnızca hukuken uygun olduğu ve yazılı olarak kararlaştırıldığı durumlarda. Aksi halde her görüşmenin ayrıntılı notlarını tutarız."],
        ["Fiziksel test yapıyor musunuz?", "Evet, isteğe bağlı olarak. Fiziksel senaryolar, test ekibinin test sırasında yanında taşıdığı imzalı bir yetki belgesi gerektirir."]
      ],
      extra: "Doğrulama prosedürlerini güçlendirmeye yönelik öneriler"
    }
  },
  {
    slug: "security-awareness-training", key: "aw", group: "se", icon: "i-grad",
    /* Training page: replaces the pentest-style labels and deliverables, and drops the retest FAQ. */
    labels: {
      "l.appr": ["Format", "Format"],
      "l.scope": ["What we cover", "Neleri anlatıyoruz"],
      "l.method": ["How it works", "Nasıl ilerliyoruz"],
      "l.find": ["Risky habits we target", "Hedeflediğimiz riskli alışkanlıklar"],
      "l.findnote": ["Behaviours we see most often in phishing simulations and incidents.", "Oltalama simülasyonlarında ve olaylarda en sık gördüğümüz davranışlar."]
    },
    deliv: [
      ["Live, interactive training sessions (remote or on site)", "Canlı ve etkileşimli eğitim oturumları (uzaktan veya yerinde)"],
      ["Presentation deck with speaker notes, tailored to your organisation", "Kurumunuza uyarlanmış, konuşmacı notlu sunum"],
      ["End-of-training quiz with results recorded per participant", "Katılımcı bazında sonuçları kayıt altına alınan eğitim sonu quiz"],
      ["Attendance list and policy acknowledgment for audit evidence", "Denetim kanıtı olarak katılım listesi ve politika onayı"],
      ["Summary report with quiz results and recommendations", "Quiz sonuçlarını ve önerileri içeren özet rapor"]
    ],
    noRetest: true,
    en: {
      title: "Security Awareness Training",
      short: "Live, scenario-based training that teaches employees to spot phishing and protect their passwords.",
      lead: "Technology stops most attacks, but one click can let the rest through. Our live awareness training uses real cases, real-looking emails and plain language, so employees leave knowing what to look for, what to do and whom to tell. Every session ends with a quiz, so you can show your auditor results, not just attendance.",
      mode: "Live sessions, remote (Teams, Zoom, Meet) or on site",
      appr: "Live and interactive, real examples and an end-of-training quiz",
      std: "PCI DSS 12.6, ISO/IEC 27001 (A.6.3), NIST SP 800-50",
      scope: [
        ["Phishing", "How phishing works, the warning signs in emails, links and attachments, and how to check a sender."],
        ["Smishing & vishing", "Fake SMS, messaging and phone scams, including CEO fraud and fake IT support calls."],
        ["Password security", "Strong passphrases, password managers and why reusing passwords is so dangerous."],
        ["Multi-factor authentication", "Why MFA matters, and how attackers try to trick people into approving prompts."],
        ["Reporting", "What to do after a suspicious message or a mistake, and why reporting quickly matters."],
        ["Compliance topics", "Your obligations under PCI DSS, KVKK/GDPR or ISO 27001, explained in plain language."]
      ],
      method: [
        ["Scoping", "Agree the audience, topics, regulations and dates, and learn about your tools and policies."],
        ["Tailoring", "Adapt the content and examples to your organisation, brand and reporting channels."],
        ["Live delivery", "Run interactive sessions with real cases, demonstrations and questions from participants."],
        ["Quiz", "Participants complete a short quiz; results are recorded per person for your records."],
        ["Reporting", "Share attendance, quiz results and the topics that need reinforcement."]
      ],
      find: [
        "Clicking links in urgent or official-looking messages without checking",
        "Entering credentials on look-alike login pages",
        "Reusing the same password for work and personal accounts",
        "Approving MFA prompts that the user did not trigger",
        "Not reporting suspicious messages, or a mistake, out of fear",
        "Sharing sensitive data over email, phone or chat without verification"
      ],
      when: [
        "Your regulator or auditor requires annual awareness training (e.g. PCI DSS 12.6)",
        "When onboarding new employees",
        "After a phishing simulation or incident shows gaps",
        "You want a measurable awareness programme, not just a slide deck"
      ],
      faq: [
        ["Can the training be delivered remotely?", "Yes. We deliver live over Teams, Zoom or Google Meet, and we can split large audiences into several sessions so everyone can take part."],
        ["Are quiz results personal data?", "Yes. Quiz results are processed in line with KVKK/GDPR. Where possible we run the quiz in your own Microsoft 365 or Google environment, so results stay with you."]
      ]
    },
    tr: {
      title: "Bilgi Güvenliği Farkındalık Eğitimi",
      short: "Çalışanlara oltalamayı fark etmeyi ve parolalarını korumayı öğreten, senaryo tabanlı canlı eğitim.",
      lead: "Teknoloji çoğu saldırıyı durdurur; ama tek bir tıklama gerisini içeri alabilir. Canlı farkındalık eğitimimiz gerçek vakalar, gerçeğe benzer e-postalar ve sade bir dil kullanır; çalışanlar neye bakacaklarını, ne yapacaklarını ve kime haber vereceklerini bilerek ayrılır. Her oturum bir quiz ile biter; denetçinize yalnızca katılımı değil, sonuçları da gösterebilirsiniz.",
      mode: "Canlı oturumlar; uzaktan (Teams, Zoom, Meet) veya yerinde",
      appr: "Canlı ve etkileşimli, gerçek örnekler ve eğitim sonu quiz",
      std: "PCI DSS 12.6, ISO/IEC 27001 (A.6.3), NIST SP 800-50",
      scope: [
        ["Oltalama (phishing)", "Oltalamanın nasıl işlediği; e-posta, bağlantı ve eklerdeki uyarı işaretleri ve göndericinin nasıl doğrulanacağı."],
        ["Smishing ve vishing", "Sahte SMS, mesajlaşma ve telefon dolandırıcılıkları; CEO dolandırıcılığı ve sahte BT destek aramaları dahil."],
        ["Parola güvenliği", "Güçlü parola cümleleri, parola yöneticileri ve parola tekrarının neden bu kadar tehlikeli olduğu."],
        ["Çok faktörlü doğrulama", "MFA'nın neden önemli olduğu ve saldırganların kullanıcıya onay verdirmek için nasıl kandırdığı."],
        ["Bildirim", "Şüpheli bir mesaj ya da yapılan bir hatadan sonra ne yapılacağı ve hızlı bildirimin neden önemli olduğu."],
        ["Uyum konuları", "PCI DSS, KVKK/GDPR veya ISO 27001 kapsamındaki yükümlülüklerin sade bir dille anlatımı."]
      ],
      method: [
        ["Kapsam", "Hedef kitleyi, konuları, mevzuatı ve tarihleri belirler; kullandığınız araçları ve politikalarınızı öğreniriz."],
        ["Uyarlama", "İçeriği ve örnekleri kurumunuza, markanıza ve bildirim kanallarınıza göre uyarlarız."],
        ["Canlı eğitim", "Gerçek vakalar, canlı gösterimler ve katılımcı sorularıyla etkileşimli oturumlar yaparız."],
        ["Quiz", "Katılımcılar kısa bir quiz çözer; sonuçlar kayıtlarınız için kişi bazında tutulur."],
        ["Raporlama", "Katılımı, quiz sonuçlarını ve pekiştirilmesi gereken konuları paylaşırız."]
      ],
      find: [
        "Acil veya resmi görünen mesajlardaki bağlantılara kontrol etmeden tıklamak",
        "Benzer görünümlü giriş sayfalarına kimlik bilgisi girmek",
        "İş ve kişisel hesaplarda aynı parolayı kullanmak",
        "Kullanıcının başlatmadığı MFA bildirimlerini onaylamak",
        "Şüpheli mesajları ya da yapılan bir hatayı korkuyla bildirmemek",
        "Hassas veriyi doğrulama yapmadan e-posta, telefon veya sohbet üzerinden paylaşmak"
      ],
      when: [
        "Düzenleyiciniz veya denetçiniz yıllık farkındalık eğitimi istiyorsa (ör. PCI DSS 12.6)",
        "Yeni çalışanların işe alışım sürecinde",
        "Bir oltalama simülasyonu veya olay eksiklikleri ortaya çıkardığında",
        "Yalnızca bir sunum değil, ölçülebilir bir farkındalık programı istiyorsanız"
      ],
      faq: [
        ["Eğitim uzaktan verilebilir mi?", "Evet. Teams, Zoom veya Google Meet üzerinden canlı veriyoruz; kalabalık grupları herkesin katılabilmesi için birden fazla oturuma bölebiliriz."],
        ["Quiz sonuçları kişisel veri mi?", "Evet. Quiz sonuçları KVKK/GDPR'a uygun işlenir. Mümkün olduğunda quiz'i kendi Microsoft 365 veya Google ortamınızda yürütürüz; sonuçlar sizde kalır."]
      ]
    }
  }
];
