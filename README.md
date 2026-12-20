# Matematik Macerası

3. sınıf matematik uygulaması. Tek sayfalık bir web uygulaması; internet gerektirmez.

İlk açılışta çocuğun adı sorulur; sonradan Ebeveyn Paneli → **👤 Çocuğun Adı** bölümünden değiştirilebilir.

**Birden fazla çocuk:** Aynı cihazda her çocuğun ayrı profili olur (seviye, rozetler, yıldızlar, rapor ayrı). Açılışta "Kim oynuyor?" ekranı çıkar; karşılama ekranındaki **👥 Oyuncu değiştir** ile geçilir. Profil ekleme/silme: Ebeveyn Paneli → **👥 Profiller**. Ebeveyn panelindeki rapor, o an açık olan profile aittir.

## Müfredat kapsamı (MEB 3. sınıf, Türkiye Yüzyılı Maarif Modeli)

| Tema | Uygulamadaki karşılığı |
|---|---|
| Sayılar ve Nicelikler (1) | Basamak Değeri (yazıyla okuma dahil), Karşılaştırma ve sıralama, Yuvarlama, Örüntüler (sayı ve şekil), Tek mi Çift mi (toplam kuralı dahil), Tahmin Et (nesne sayısı), Romen Rakamları |
| Sayılar ve Nicelikler (2) | Kesirler, Saat Okuma, Ölçü Birimleri (cm-m-km, g-kg-ton, saniye-dakika-saat-gün-hafta-ay-yıl, litre), Paralarımız, Tahmin Et (süre) |
| İşlemlerden Cebirsel Düşünmeye | Dört işlem, Okul Defteri (eldeli toplama, üç sayıyla toplama, onluk bozma, alt alta çarpma, adım adım bölme), Çarpım Tablosu, Kalanlı Bölme, 10 ve 100 ile Kısa Yol, Tahmin, Eksik Sayı ve eşitlik, Problemler (tek/iki adımlı, problem-işlem eşleştirme), Sayı Makinesi |
| Nesnelerin Geometrisi (1) | Şekiller, Cisimler, Çevre |
| Nesnelerin Geometrisi (2) | Simetri (simetri doğruları, kareli zeminde simetrik şekli tamamlama) |
| Veriye Dayalı Araştırma | Veri ve Grafik (sıklık tablosu, çetele, nokta grafiği, şekil grafiği) |

Ekranda yapılamayan kısımlar (cetvelle çizim, gerçek sıvı ölçme, kendi problemini yazma, veri toplama projesi) sınıf içi etkinliklerle tamamlanmalıdır.

## Bilgisayarda açmak

`index.html` dosyasına çift tıklayın. Stiller ve yazı tipi klasörün içinde olduğu için internet gerekmez.

## Tablete / telefona uygulama olarak kurmak

Ana ekrana kurulabilmesi (PWA) için klasörün bir **https** adresinden yayınlanması gerekir.
Klasörün tamamı (`node_modules` ve `src` hariç) herhangi bir statik barındırma servisine
(GitHub Pages, Netlify, Cloudflare Pages vb.) yüklenebilir. Sonra tablette adresi açın:

- **iPad / iPhone (Safari):** Paylaş → "Ana Ekrana Ekle"
- **Android (Chrome):** ⋮ menü → "Uygulamayı yükle"

İlk açılıştan sonra uygulama internet olmadan da çalışır.

Evdeki ağda denemek için: `npm run serve`, ardından tabletten `http://<bilgisayarın-ip-adresi>:8080`
(Bu yöntemde ana ekrana kurma ve internetsiz çalışma, tarayıcı https istediği için çalışmayabilir.)

## Ödül sistemi (ebeveynler için)

| | Nasıl kazanılır | Ne işe yarar |
|---|---|---|
| 🏆 XP / Seviye | Her çözülen soru (zorluk arttıkça daha çok; yanlışta bile +2 emek puanı) | Seviye ve unvan ("Hesap Ustası" vb.) |
| ⭐ Yıldız | İlk denemede doğru (zor seviyede 2), seri bonusu, günlük hedef, görevler, rozetler | Ödül Dükkanı: avatar, tema, çıkartma albümü |
| 🎯 Günlük hedef | Günde X soru (Ebeveyn Paneli'nden 10–50 arası hazır seçenek ya da 5–200 arası elle; her profilin kendi hedefi) | 🔥 Gün serisi; 7 günde bir 🧊 telafi hakkı |
| 📋 Günün görevleri | Her gün 3 görev; ilki otomatik olarak en çok zorlandığı konudan | Yıldız |
| 🎖️ Rozetler | Bronz/Gümüş/Altın kademeler; sadece **ilk denemede** doğrular sayılır | Her çarpım tablosu için ayrı ustalık rozeti |

## İlerlemeyi taşımak

Kayıtlar tarayıcıda, açıldığı adrese özel tutulur. Başka bir cihaza ya da adrese geçerken:
Ebeveyn Paneli → **💾 Yedek Al**, yeni yerde → **📂 Yedekten Yükle**. Yedek, o an açık olan profile aittir; yüklenince açık profilin yerine geçer.

## Geliştirme

```bash
npm install      # ilk sefer
npm run build    # index.html'de yeni Tailwind sınıfı kullandıktan sonra styles.css'i yeniden üretir
```

Uygulama dosyalarını değiştirdikten sonra `sw.js` içindeki `CACHE_VERSION` değerini (örn. `arya-math-v8`)
ve `index.html` ile `sw.js` içindeki `styles.css?v=` numarasını birlikte artırın; kurulu uygulamalar bir
sonraki açılışta yeni sürümü alır ve eski stil dosyası kullanılmaz.

| Dosya | Ne işe yarar |
|---|---|
| `index.html` | Uygulamanın tamamı (HTML + JavaScript) |
| `styles.css` | Derlenmiş Tailwind stilleri (elle düzenlemeyin, `npm run build` üretir) |
| `src/input.css`, `tailwind.config.js` | Stil kaynakları |
| `fonts/` | Quicksand yazı tipi (Türkçe karakterli) |
| `manifest.webmanifest`, `sw.js`, `icons/` | Uygulama olarak kurulma ve internetsiz çalışma |
