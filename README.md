# Süper Arena

Link: https://egeyigitkosee-rgb.github.io/super-arena/
Hazırlayan: Ege Yiğit Köse

## Fikir
**Süper Arena**, Türkiye'nin 4 Büyük kulübünü (Beşiktaş, Fenerbahçe, Galatasaray, Trabzonspor) kendi stadyum atmosferi, takım renkli soyunma odası ve 8 farklı oyun moduyla bir araya getiren, kurulum veya dış sunucu gerektirmeyen etkileşimli bir web futbol oyunudur. Futbol tutkunları ve tarayıcıda hızlı ama derinlikli maç deneyimi arayan oyuncular için tasarlanmıştır. Onu benzer mini futbol oyunlarından ayıran temel özellik, soyunma odasında yapılan her özelleştirmenin — isim, forma numarası, Kaleci dahil 7 karakter, 6 kulüp forması, 14 renkli krampon/bant/eldiven ve Şut Gücü/Falso/Refleks geliştirmelerinin — doğrudan sahadaki canlı vektörel oyuncuya, top fiziğine ve indirilebilir oyuncu kartına yansımasıdır.

## İmza etkileşimi
Ziyaretçinin aklında kalan ana etkileşim, **Soyunma Odası → Saha** bütünlüğü ile sahadaki **W, A, S, D destekli 3B derinlik hissi ve zamanlı şut/falso kontrolüdür**. Oyuncu özellikle **1v1 (Karşı Karşıya)** ve **Kariyer Modu** aşamalarında `W, A, S, D` tuşlarıyla ileri-geri ve sağa-sola koşarak kaleye yaklaşır; yaklaştıkça saha, kale ve açıyı daraltmak için öne çıkan kaleci perspektifte büyürken hafif kamera paralaksı oyuncuyu takip eder. Kariyer frikik aşamalarında ise baraj oyuncunun yatay hareketine senkronize şekilde kayarak şut hattını kapatmaya çalışır.

Şut anında oyuncu kaleye tıklayıp sürükleyerek veya `Space` tuşuna basılı tutup bırakarak güç barındaki yeşil ideal bölgeyi yakalar; aynı anda falso (Magnus kıvrımı), hava durumuna bağlı rüzgar sapması, 20m–25m–30m mesafe/baraj sıçraması, iç/dış direk çarpma fiziği, ağ yumuşaması ve 90+X son dakika gerilimi devreye girer. Gol atıldığında takım renkli kutlama bandı, 96 taraftarlı tribün tepkileri ve tarayıcıda sentezlenen `"GOOOL!"` ses efektleri eş zamanlı olarak çalışır.

## Görsel dil
- **Tarz ve neden bu tarz:** Modern TV spor yayını (broadcast HUD) estetiği ile koyu cam efektli (*dark glassmorphism*) stadyum arayüzü birleştirilmiştir. Koyu zemin üzerinde yüksek kontrastlı kulüp vurguları ve net vektörel SVG karakter/forma çizimleri, hem soyunma odasındaki ekipman detaylarının hem de sahadaki güç barı, yörünge kılavuzu ve rüzgar/zamanlama rozetlerinin maç temposunda anında okunabilmesini sağlar.
- **Renkler ve yazı tipleri:**
  - *Genel arayüz:* Koyu stadyum zemini `#090b0f`, ana metin `#f8fafc`, ikincil metin `#94a3b8`, altın reyting/rozet vurgusu `#f5c451`, saha ve ideal güç bölgesi yeşili `#22c55e`.
  - *4 Büyükler kulüp temaları:* Beşiktaş (`#0a0b0e`, `#ffffff`, `#e30a17`), Fenerbahçe (`#0b2559`, `#facc15`, `#eab308`), Galatasaray (`#a90432`, `#fdb912`), Trabzonspor (`#8b0e2e`, `#38bdf8`, `#2eb5e5`).
  - *14 renkli ekipman paleti:* Siyah `#111318`, Beyaz `#f8fafc`, Mavi `#2563eb`, Yeşil `#16a34a`, Kırmızı `#dc2626`, Turuncu `#f97316`, Pembe `#ec4899`, Mor `#9333ea`, Turkuaz `#06b6d4`, Sarı `#facc15`, Bordo `#8b0e2e`, Neon Sarı `#ccff00`, Kahverengi `#78350f`, Ten Rengi `#e8b896`.
  - *Yazı tipleri:* Skor tabelası, başlıklar ve forma arkası isim/numara baskıları için **Oswald** (`500, 600, 700`); genel arayüz metinleri ve kontrol panelleri için **Outfit** (`400, 500, 600, 700, 800`).
- **Görsellerimi nasıl ürettim:** Oyundaki karakter portreleri ve tam boy oyuncular, kulüp armaları, 4 takımın 24 farklı forma deseni (kaleci formaları dahil), uzun kollu kaleci görünümü ve 14 renkli eldivenler, baraj savunmacıları, soyunma odası dolapları ve 96 taraftarlı canlı tribün herhangi bir dış görsel üretim aracı kullanılmadan tamamen **kodla üretilen dinamik SVG** ve **HTML5 Canvas 2D** çizimleriyle oluşturuldu. Stadyum arka planlarında kullanılan 12 yerel fotoğraf (`resim/kart_1`–`kart_12`) ise her kulüp için Tribün, Saha ve Kuş Bakışı olmak üzere 3 kamera açısı sunmak üzere projeye yerel JPEG varlıkları olarak dahil edildi.

## Teknolojiler ve kütüphaneler
Proje harici bir JavaScript çerçevesi (React, Three.js vb.) veya paket bağımlılığı olmadan saf web teknolojileriyle geliştirilmiştir:

- **HTML5 (`index.html`):** Soyunma odası, maç hazırlık ekranı, 8 oyun modunu barındıran saha sahnesi (Frikik, Penaltı, Kaleci, Hedef, Süreli Mod, 2 Kişilik Kapışma, 1v1 Karşı Karşıya, Kariyer Modu), skor tabelası ve maç sonu özet kartı yapısını kurar.
- **CSS3 (`styles.css`):** CSS Grid/Flexbox ile duyarlı ekran düzenini, CSS değişkenleriyle 4 kulüp temasını, 4 hava durumu atmosferini (Güneşli, Akşam Işıkları, Yağmurlu, Karlı), 3B kamera paralaksını (`--cam-x`, `--cam-y`, `--cam-zoom`, `--onevone-goal-scale`) ve baraj sıçrama/adımlama animasyonlarını yönetir.
- **Vanilla JavaScript ES6+ (`app.js`):** `requestAnimationFrame` tabanlı oyun döngülerini, güç/falso/rüzgar sapması ve direk/ağ fiziğini, W-A-S-D serbest hareketini, 1v1 kaleci açı kapatma yapay zekâsını, dinamik baraj takibini ve 6 aşamalı Kariyer ilerleme mantığını çalıştırır.
- **HTML5 Canvas 2D API:** Canlı falsolu yörünge önizlemesini, top hareket izini, derinliğe göre ölçeklenen zemin gölgelerini, konfeti/yağmur/kar parçacıklarını, kaçırılan şut tribün efektlerini ve yüksek çözünürlüklü PNG oyuncu kartı indirme özelliğini çizer.
- **Web Audio API & Web Speech API:** Dış ses dosyası kullanmadan topa vuruş, baraj çarpma, direk çınlaması, kaleci kurtarışı, hakem düdüğü, tribün uğultusu ve `"GOOOL!"` anonsunu tarayıcıda gerçek zamanlı olarak sentezler.
- **Web Storage API (`localStorage`):** Seçilen karakteri (`superArenaCharId`), 14 renkli ekipman tercihlerini (`superArenaGear`), özellik geliştirmelerini (`superArenaUpgrades`), Kariyer aşama/puan/istatistiklerini (`superArenaCareer`), 2. oyuncu adını (`superArenaVersusP2Name`) ve tüm mod rekorlarını tarayıcıda kalıcı olarak saklar.
- **Google Fonts:** Arayüzde ve forma baskılarında kullanılan `Oswald` ve `Outfit` yazı tiplerini sağlar.

## Yapay zekâ ile nasıl çalıştım
- **Kullandığım araçlar:** Özellik tasarımı, kod geliştirme, mimari refaktör ve hata ayıklama için **Antigravity (Gemini tabanlı yapay zekâ kodlama ajanı)**; yapılan değişikliklerin mevcut modları bozmadığını doğrulamak için **Node.js** sözdizimi ve otomatik DOM regresyon test betikleri kullanıldı.
- **En çok işe yarayan üç prompt:**
  1. Mevcut tüm oyun modlarını, fizik kurallarını ve soyunma odası panelini tek tek koruma şartı koyarak yeni özellik isteyen prompt'lar (ör. Kaleci karakterinin 14 renkli eldiven ve Kaleci Modu ile tam uyumlu eklenmesi).
  2. Kariyer Moduna `W, A, S, D` hareketi, 3B derinlik/kamera takibi, 1v1 kaleciyle karşı karşıya koşma-vurma zamanlaması ve dinamik baraj takibini adım adım tarif eden mekanik prompt'ları.
  3. Kariyer aşamalarındaki 6/6 tam isabet zorunluluğunu kaldırıp 6 atış üzerinden skora göre kademeli puanlama (`+1 / +2 / +3` gelişim puanı) ve 1 → 2 → 3 aşama geçişlerini düzenleyen dengeleme prompt'u.
- **Ajanın yanlış yaptığı ve benim düzelttiğim bir şey:** Kariyer Modu ilk eklendiğinde aşamaların atış sayıları tutarsızdı (bazıları 5, bazıları 6 atıştı), ödül sistemi skora göre kademeli değil tek sabit puandı ve Kariyer frikik aşamasında oyuncu `W, A, S, D` ile yatay hareket ederken baraj sabit kalıyordu; ayrıca 1v1 mekaniği yalnızca Kariyer içine bağlıydı. Bu eksikler tespit edilip düzeltilerek tüm kariyer aşamaları 6 atışlık barajlı ve kademeli puanlama yapısına kavuşturuldu, oyuncuyu takip eden dinamik baraj eklendi ve bağımsız 1v1 modu ana modlar arasına alındı. Kod düzenlemeleri sırasında `app.js` içinde çoklu hedef eşleşmesiyle oluşan yinelenen bloklar ve `renderCareerSetupUI` içine yanlışlıkla eklenen dinleyici de fark edilerek temizlendi.
- **İlk hâlden son hâle yaptığım en önemli tasarım değişikliği ve nedeni:** Projenin başlangıçtaki forma/karakter önizleme ve temel frikik yapısından çıkıp **Soyunma Odası → Maç Hazırlığı → 8 Modlu Canlı Saha** akışına ve `W, A, S, D` ile 3B derinlik hissi veren aktif oynanışa dönüştürülmesi oldu. Bunun nedeni, soyunma odasında yapılan görsel ve istatistiksel özelleştirmelerin sadece vitrinde kalmayıp sahadaki şut, falso, refleks, 1v1 ve kariyer ilerlemesine doğrudan etki etmesini sağlamaktı.
- **Yapay zekânın önerdiği ama kabul etmediğim bir şey ve nedeni:** Kaleci karakteri seçildiğinde oyuncuyu otomatik olarak yalnızca Kaleci Modu'na yönlendirmek ya da Kariyer aşamalarında tek sabit ödül/tam isabet baskısı kurmak yerine, oyuncunun seçtiği karakterle tüm modları özgürce oynayabilmesi ve Kariyer'de minimum barajı geçerek performansına göre kademeli gelişim puanı kazanması tercih edildi.

## Zorluklar ve öğrendiklerim
En büyük zorluk, tek bir `app.js` dosyası içinde 8 farklı oyun modunun (`freekick`, `penalty`, `keeper`, `target`, `timed`, `versus`, `onevone`, `career`) aynı saha DOM elemanlarını, canvas katmanlarını, zamanlayıcıları ve klavye olaylarını paylaşırken birbirini bozmamasını sağlamaktı. Özellikle 3B kamera paralaksı ve büyüyen kale ölçeklemesi sırasında tıklama/hedefleme ve direk çarpışma koordinatlarının sapmaması için `getBoundingClientRect()` tabanlı dinamik geometri hesabını korumak kritik oldu.

Bu süreçte `getActivePlayMode()` ve `isFreeMoveMode()` gibi ortak durum soyutlamalarıyla yeni modları mevcut fizik motoruna temiz biçimde bağlamayı, mod geçişlerinde tüm animasyon/CSS değişkenlerini sıfırlamayı (`clearCareer3DVisuals`, `stopAllArenaLoops`) ve her yeni özellikten sonra otomatik regresyon testleriyle mevcut tüm mekanikleri doğrulamanın değerini öğrendim.

## Kaynaklar ve lisanslar
- **Yazı tipleri:** `Oswald` ve `Outfit` — [Google Fonts](https://fonts.google.com/) üzerinden yüklenmektedir (**SIL Open Font License 1.1 / OFL-1.1**).
- **İkonlar ve vektörel grafikler:** Tüm oyuncu gövdeleri, yüz/saç stilleri, kulüp armaları, 24 forma deseni, kaleci eldivenleri, soyunma odası dolapları ve tribün taraftarları proje içinde özel SVG/Canvas koduyla üretilmiştir; arayüz rozetlerinde standart Unicode emojiler kullanılmıştır.
- **3B modeller:** Harici 3B model dosyası veya 3B motor kullanılmamıştır; 3B derinlik hissi CSS perspektif/paralaks dönüşümleri ve Canvas ölçekleme/gölge hesaplamalarıyla oluşturulmuştur.
- **Sesler:** Harici ses dosyası kullanılmamıştır; tüm ses efektleri ve gol anonsu tarayıcının yerleşik **Web Audio API** ve **Web Speech API** arayüzleriyle üretilmektedir.
- **Stadyum arka plan görselleri:** `resim/kart_1` – `resim/kart_12` dosyaları projeye yerel olarak eklenmiş stadyum fotoğraflarıdır (kişisel/eğitim projesi kapsamında yerel varlık olarak kullanılmıştır).
