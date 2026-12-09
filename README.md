# KariyerTakip — Staj & İş Başvuru Takip Panosu (Career CRM)

Staj ve iş başvurularını süreç aşamalarına göre düzenli takip etmeyi sağlayan, tarayıcı `LocalStorage` tabanlı modern ve tamamen Türkçe bir web uygulamasıdır.

## Canlı Demo ve Bağlantılar
- **Canlı Uygulama (Netlify):** [https://kariyer-takip.netlify.app/](https://kariyer-takip.netlify.app/)
- **GitHub Deposu:** [https://github.com/ALIBERKO/kariyer-takip](https://github.com/ALIBERKO/kariyer-takip)

## Ekran Görüntüsü

![KariyerTakip Arayüzü](./screenshots/ekran-goruntusu.png)

## Özellikler
- **Özet İstatistik Kartları:** Toplam başvuru sayısı, aktif mülakat/teknik süreç sayısı, teklif sayısı ve mülakata dönüş oranı (%).
- **Anlık Arama ve Filtreleme:** Şirket veya pozisyon adına göre arama ve çalışma şekline (*Tümü, Uzaktan, Hibrit, Ofis*) göre filtreleme.
- **5 Sütunlu Kanban Panosu:** *Başvuruldu*, *Mülakat*, *Teknik Test*, *Teklif* ve *Olumsuz* sütunları arasında sürükle-bırak veya kart üzerindeki kontrollerle hızlı aşama geçişi.
- **Başvuru Ekleme & Düzenleme Modalı:** Şirket, pozisyon, çalışma şekli, aşama, başvuru/mülakat tarihi ve not yönetimi.
- **Kalıcı Yerel Veri (`LocalStorage`):** Tüm başvurular `kariyer_takip_v1` anahtarıyla tarayıcıda saklanır; ilk açılışta örnek veriler yüklenir ve tek tıkla sıfırlanabilir.

## Kullanılan Teknolojiler
- **React** (Vite ile)
- **Tailwind CSS** (`@tailwindcss/vite`)
- **Lucide React** (ikonlar)
- **LocalStorage** (veri kalıcılığı)
- **Git & GitHub** (sürüm kontrolü)
- **Netlify** (canlı yayın)

## Kurulum ve Çalıştırma
```bash
git clone [https://github.com/ALIBERKO/kariyer-takip.git](https://github.com/ALIBERKO/kariyer-takip.git)
cd kariyer-takip
npm install
npm run dev