# Gülay Alu — Kişisel Marka Sitesi

Bu klasör Gülay Alu'nun kişisel marka web sitesidir. Site, Gülay'ın kurucusu olduğu
**AI Power Academy**'yi, eğitim içeriklerini ve hizmetlerini tanıtır.

## Site sahibi hakkında
- Her adımı kısa, sade Türkçe ile anlat; teknik bilgi varsayma.
- Yabancı bir terim geçtiğinde ilk seferde bir cümleyle açıkla.
- Bir şeyi değiştirmeden önce ne yapacağını, sonra ne yaptığını söyle.
- Şifre, kart ve hesap bilgilerini asla sen yazma.

## Marka
- **Kim için:** Sıfırdan başlayan, yapay zekâyla para kazanmayı öğrenmek isteyen kadınlar.
- **Renkler:** Bordo, siyah ve beyaz ağırlıklı.
  - Bordo: `#7A1C2C` (koyu bordo `#4E0F1A`)
  - Siyah: `#0F0C0C`
  - Beyaz / krem: `#FAF6F1`
- **Yazı tipleri:** Başlıklar `Fraunces` (havalı, karakterli serif), metinler `Manrope` (okunaklı).
  İkisi de Türkçe karakterleri (ğ, ş, ı, İ) destekler.
- **Ne olmasın:** Klasik yapay zekâ siteleri gibi olmasın. Mor-mavi geçişler, neon ışıklar,
  robot / beyin görselleri, "fütüristik" süsler kullanma. Sade, şık, dergi havasında kalsın.
- **Ses tonu:** Samimi, cesaret veren, abartısız. "Sen" diye hitap et.

## Akademi bilgileri (sitede bu şekilde geçmeli)
- "Türkiye'nin en büyük yapay zekâ ve dijital danışmanlık akademisi"
- 2.500'ü aşkın öğrenci, bu sayı her gün artıyor
- Türkiye'nin en fazla öğrenci başarısına sahip tek akademisi
- **Tek eğitim, tek çatı:** Ayrı ayrı paketler yok. "Başlangıç eğitimi" gibi ayrı bir eğitim YOK.
  AI Power Academy tek eğitimdir; farklı farklı eğitimler onun içindedir.
- Diğer hizmet: Birebir Danışmanlık (WhatsApp'tan bilgi alınır)
- Sınırsız erişim, ömür boyu erişim, aylık abonelik yok: "Bir kere al, sınırsız aramızda ol"
- Akademinin içinde "Öğrenci AI çalışmaları" var
- **Komisyonlu akademi satış hakkı:** Bir kere al, sınırsız sat. Dahil edilen her kişiden %80 komisyon.

## Zorunlu öğeler
- Sağ altta her sayfada görünen **WhatsApp düğmesi**.
- Satın alma düğmeleri **Shopier** linkine gider.
- WhatsApp numarası ve Shopier linki tek yerde durur: `script.js` dosyasının en üstündeki
  `AYARLAR` bölümü. Değiştirmek için sadece orayı düzenle.

## Dosyalar
- `index.html` — sayfanın içeriği (bölümler: giriş, ben kimim, akademi, eğitimler,
  nasıl ilerliyoruz, öğrenci sonuçları, sık sorulanlar, iletişim)
- `style.css` — renkler, yazı tipleri, yerleşim
- `script.js` — WhatsApp / Shopier linkleri ve menü
- `gulay.jpg` — Gülay'ın fotoğrafı (Ben Kimim bölümü)
- `egitimler/` — Skool'daki eğitim kapak görselleri (Akademinin İçinde galerisi)
- `kvkk.html` — KVKK aydınlatma metni; `gizlilik.html` — gizlilik ve çerez politikası
  (veri sorumlusu: Gülay Alu, gerçek kişi; şirket yok, istisna belgesiyle satış. Adres/vergi bilgisi sitede yer ALMAZ.)

## Eğitim listesi
- Kaynak: Skool → AI POWER ACADEMY → Classroom. Sadece yayında ve üyelere açık olan eğitimler sitede yer alır.
  Taslaklar (POWER 1-7, Arapça / Almanca sürümler, gizli olanlar) sitede yer almaz.
- Kasım 2026 itibarıyla 57 yayında eğitim var. Sayı değişirse "Akademinin İçinde" bölümündeki
  başlığı, kategori sayılarını ve eğitim kartındaki "57 eğitimin tamamı" yazısını birlikte güncelle.

## Mobil uyum (her güncellemede zorunlu)
Site ziyaretçilerinin çoğu telefondan gelir. Bu yüzden site her zaman mobil uyumlu kalmalı.
Her değişiklikte, ne kadar küçük olursa olsun, şunlara dikkat et:
- Yeni eklenen her bölüm telefonda (375 px genişlik), tablette (768 px) ve bilgisayarda düzgün görünmeli.
- Sayfa yana kaymamalı. Hiçbir öğe ekrandan taşmamalı.
- Yazılar telefonda rahat okunmalı. Metin en az 16 px olmalı.
- Düğmeler parmakla kolayca basılacak büyüklükte olmalı (en az 44 px yüksekliğinde).
- WhatsApp düğmesi telefonda içeriğin üstünü kapatmamalı ve her zaman görünmeli.
- Telefonda üst menü, açılır menü (☰) olarak çalışmalı.
- Değişiklikten sonra telefon görünümünü tarayıcıda açıp kontrol et. Ne gördüğünü Gülay'a kısaca söyle.
- Bir sorun görürsen, işi bitti saymadan önce düzelt.

## Öğrenci yorumları
- Yorumlar yalnızca Gülay'ın gönderdiği gerçek öğrenci mesajlarından alınır. İsim ya da rakam asla uydurulmaz.
- Sitede öğrenci mesajlarının **ekran görüntüleri** kullanılır. Gülay, öğrencilerin hepsinden izin aldı.
- Görseller `ogrenciler/` klasöründe durur (`sonuc-01.jpg` ...), 820 px genişliğe küçültülür.
- Eklemeden önce her görüntüye bakılır. Dekont, IBAN, TC kimlik, telefon, e-posta, müşteri bilgisi
  ve öğrenci dışındaki kişilerin adları görünüyorsa o kısım kırpılır.
- Kazanç içeren bölümün altında "kazanç kişiden kişiye değişir" notu her zaman kalır.

## Yayın
- Canlı site: https://gulayalupower.com (GitHub Pages, ücretsiz; 2 Aralık 2026'da aipoweracademy.co'dan taşındı)
- Eski adres aipoweracademy.co, ayrı bir depodan yönlendirilir: https://github.com/gulsealu/aipoweracademy-yonlendirme
  (gelen herkesi aynı sayfanın gulayalupower.com adresine gönderir). Eski alan adı yenilenmezse bu depo silinebilir.
- GitHub deposu: https://github.com/gulsealu/gulsealu.github.io (herkese açık)
- GitHub aracı: `~/.local/bin/gh` (gulsealu hesabına bağlı)
- Güncellemeyi yayına almak: değişiklikleri kaydet (`git add -A && git commit`), sonra `git push`.
  `style.css` veya `script.js` değiştiyse index.html'deki `?v=` numarasını bir artır (tarayıcı önbelleği için).
  GitHub Pages 1-2 dakika içinde siteyi yeniler. Sonra canlı siteyi telefon ve bilgisayarda kontrol et.
- Yayına almadan önce yeni görsellerde konum bilgisi (GPS) olup olmadığına bak; varsa sil.
- Orijinal iPhone fotoğrafları (HEIC) ve `.claude/` klasörü `.gitignore` ile yayın dışında tutulur.

## Alan adı
- **Yeni ana alan adı: gulayalupower.com** (Turhost, 2 Aralık 2026'da alındı, bitiş 2 Aralık 2027). İsim sunucuları `dns1/dns2.turhost.com`,
  DNS: 4 A kaydı (185.199.108/109/110/111.153) ve `www` CNAME → `gulsealu.github.io`. HTTPS açık. Depodaki `CNAME` dosyası: gulayalupower.com.
  Turhost'un hazır `mail`, `ftp` CNAME ve MX kayıtları henüz duruyor (e-posta kurulurken MX değişecek).

### Eski alan adı (yönlendirme)
- Alan adı: **aipoweracademy.co** (Turhost, 27 Kasım 2026'da alındı, bitiş 28.11.2027, Whois gizliliği açık)
- Turhost DNS: 4 A kaydı (185.199.108/109/110/111.153) ve `www` CNAME → `gulsealu.github.io`
- İsim sunucuları `dns1/dns2.turhost.com`. DNS yayıldı.
- HTTPS açık (Let's Encrypt sertifikası, GitHub otomatik yeniler). http ve www adresleri https://aipoweracademy.co'ya yönlenir.
- aipoweracademy.co artık `aipoweracademy-yonlendirme` deposunun GitHub Pages alan adı.

## E-posta
- **Sitede e-posta adresi YOK** (2 Aralık 2026, Gülay'ın kararı: "aipoweracademy.co hiçbir yerde görünmesin"). İletişim sadece WhatsApp;
  KVKK başvurusu da WhatsApp'tan. Yeni e-posta açılırsa sitede iletişim, alt bilgi, KVKK, gizlilik ve JSON-LD'ye eklenebilir.
- Gülay'ın kullandığı adres hâlâ **gulay@aipoweracademy.co** (sitede gösterilmez). aipoweracademy.co yenilenmeyecekse
  28 Kasım 2027'den önce yeni e-postaya geçilmeli. (iCloud+ Özel E-posta Alanı, "Yalnızca Siz", Gülay'ın iCloud+ planına dahil)
- Mailler iPhone/Mac'teki Mail uygulamasına gelir. Ayar: icloud.com → iCloud+ Özellikleri → Özel E-posta Alanı.
- Turhost DNS'teki e-posta kayıtları (değiştirme, silme):
  - MX @ → `mx01.mail.icloud.com.` ve `mx02.mail.icloud.com.` (öncelik 10)
  - TXT @ → `apple-domain=...` (Apple doğrulaması) ve `v=spf1 include:icloud.com ~all` (SPF)
  - CNAME `sig1._domainkey` → `sig1.dkim.aipoweracademy.co.at.icloudmailadmin.com.` (DKIM)
- Turhost'un hazır `mail` ve `ftp` CNAME kayıtları kullanılmıyor, zararsız.

## Kaldığımız yer ve sıradaki adımlar (28 Kasım 2026)
- Tamamlandı: site, GitHub yayını, aipoweracademy.co alan adı, HTTPS, gulay@aipoweracademy.co e-postası.
- Tamamlandı ayrıca: Shopier bağlantısı, KVKK ve gizlilik sayfaları, SEO temeli ve Search Console.
- Teslim tamamlandı (28 Kasım 2026): "aipoweracademy.co — Site Teslim Belgesi" Claude Yapıtlar'da duruyor
  (hesaplar, giderler, silinmeyecek DNS kayıtları, güncelleme, aylık bakım, markaya teslim şablonu). Şifre içermez.
- Alan adı bitişi: 28 Kasım 2027. Turhost'ta otomatik yenileme YOK; 28 Ekim 2027 civarı elle yenilenmeli
  (Turhost → Alan Adları → aipoweracademy.co → Yenile). Yenileme bedeli: 1.825,20 TL / yıl (Kasım 2026).
- Shopier bağlandı: satın alma düğmeleri https://www.shopier.com/gulayalu/50956937 ürün sayfasına gider
  (ürün: "AI POWER ACADEMY ERİŞİM + SINIRSIZ KURUCU MENTÖRLÜĞÜ", 20.000 TL). İletişim formu istenmiyor.
- Bekleyen: Skool'daki AI Influencer kapağında "INLFLUENCER" yazım hatası.

## SEO
- Başlık: "Gülay Alu | AI Power Academy – Yapay Zekâ ile Para Kazanmayı Öğren"; açıklama 160 karakteri geçmemeli.
- `og-image.jpg` (1200x630, paylaşım önizlemesi), `favicon.svg` ve `apple-touch-icon.png` (site simgesi).
- index.html'de JSON-LD yapılandırılmış bilgi (WebSite, Person: Gülay Alu, EducationalOrganization: AI Power Academy).
- `sitemap.xml` ve `robots.txt` var. Yeni sayfa eklenirse sitemap.xml'e de ekle ve `lastmod` tarihini güncelle.
- Google Search Console (yeni): "gulayalupower.com" alan adı mülkü, Gülay'ın kendi adına olan Google hesabında (2 Aralık 2026).
  Turhost'ta gulayalupower.com için `google-site-verification=Qduk9...` TXT kaydıyla doğrulandı; bu kaydı SİLME.
  Site haritası gönderildi (ilk denemede "Getirilemedi", Google kendisi tekrar dener), ana sayfa için dizine ekleme istendi.
- aipoweracademy.co aramalarda görünmesin istendi: 2 Aralık 2026'da aynı Google hesabında "https://aipoweracademy.co/" (URL ön eki) mülkü
  eklendi ve tüm site için geçici kaldırma isteği gönderildi (yaklaşık 6 ay). Yönlendirme sayfalarında `noindex` ve yeni adrese `canonical` var,
  bu yüzden süre dolunca da geri gelmemesi beklenir. Search Console hesabı: Gülay Alu adlı Google hesabı (aynı tarayıcıdaki ikinci hesap).
- Eski kayıt: "aipoweracademy.co" alan adı mülkü doğrulandı (28 Kasım 2026), site haritası gönderildi,
  ana sayfa için dizine ekleme istendi. Doğrulama Turhost'taki `google-site-verification=...` TXT kaydıyla yapılır; bu kaydı SİLME.
- SEO'da sonraki adımlar: birkaç hafta sonra Search Console'da hangi aramalarla bulunduğuna bak; Google İşletme profili;
  Instagram/YouTube profillerine site linkini ekle.

## Satış ve iade
- Satışlar Gülay'ın kendi adına, Shopier üzerinden yapılır.
- Dijital ürün: eğitime erişim açıldıktan sonra **iade yoktur**. Bu bilgi SSS'de, alt bilgide ve gizlilik sayfasında yazar.
- Sitede çerez veya takip aracı (Analytics, Pixel) yok. Eklenirse gizlilik sayfası ve çerez onayı güncellenmeli.

## Ziyaretçi sayacı (2 Aralık 2026)
- **GoatCounter** (ücretsiz, çerezsiz, çerez onayı gerekmez). Rapor ekranı: https://gulayalupower.goatcounter.com
- Kod, her sayfada `</body>` öncesinde tek satır: `<script data-goatcounter="https://gulayalupower.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>`
- Yeni sayfa eklenirse bu satırı ona da ekle. Gizlilik sayfasının 3. bölümünde GoatCounter notu var.

## Kurallar
- Öğrenci sonuçları için gerçek isim ya da kazanç rakamı uydurma.
- Ek kütüphane ya da kurulum gerektiren araç ekleme; site düz HTML, CSS ve JS olarak kalsın.
