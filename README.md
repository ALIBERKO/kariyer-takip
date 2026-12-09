# KariyerTakip — Staj & İş Başvuru Takip Panosu (Career CRM)

| Bilgi | Bağlantı / Detay |
| :--- | :--- |
| **Canlı Uygulama (Netlify)** | [https://kariyer-takip.netlify.app/](https://kariyer-takip.netlify.app/) |
| **GitHub Deposu (Public)** | [https://github.com/ALIBERKO/kariyer-takip](https://github.com/ALIBERKO/kariyer-takip) |

---

## 1. Proje Açıklaması

**KariyerTakip**, staj ve iş başvuru süreçlerini tek bir merkezden düzenli, görsel ve ölçülebilir biçimde takip etmek amacıyla geliştirilmiş, tarayıcı `LocalStorage` tabanlı modern bir **Web Uygulaması (Career CRM)** projesidir.

### Temel Özellikler
- **Özet İstatistik Kartları (KPI):** Toplam başvuru sayısı, aktif mülakat/teknik süreç sayısı, alınan teklif sayısı ve sıfıra bölünme korumalı mülakata dönüş oranı (%).
- **Anlık Arama ve Filtreleme:** Şirket adı veya pozisyon başlığına göre anlık metin araması; *Tümü, Uzaktan, Hibrit, Ofis* seçeneklerine göre çalışma şekli filtresi.
- **5 Sütunlu Kanban Panosu:** `Başvuruldu`, `Mülakat`, `Teknik Test`, `Teklif` ve `Olumsuz` sütunları arasında **HTML5 Sürükle-Bırak (Drag & Drop)** veya kart içi durum seçicisi ile hızlı aşama güncelleme.
- **Başvuru Ekleme ve Düzenleme (CRUD Modal):** Yeni başvuru ekleme, mevcut başvuruyu düzenleme, mülakat tarihi/not yönetimi ve onaylı silme işlemi.
- **Kalıcı Yerel Veri (`LocalStorage`):** Tüm başvurular `kariyer_takip_v1` anahtarıyla güvenli (`try/catch`) biçimde tarayıcıda saklanır. İlk açılışta 5 gerçekçi örnek başvuru otomatik yüklenir ve tek tıkla sıfırlanabilir.
- **Duyarlı (Responsive) Arayüz:** Masaüstü ve mobil ekranlarda taşma olmadan çalışan modern kurumsal tasarım.

---

## 2. Proje Ekran Görüntüsü

![KariyerTakip Uygulama Ekran Görüntüsü](./screenshots/ekran-goruntusu.png)

---

## 3. Kullanılan Teknolojiler ve Araçlar

| Kategori | Teknoloji / Araç | Kullanım Amacı |
| :--- | :--- | :--- |
| **İşaretleme** | HTML5 | Semantik sayfa yapısı, form elemanları ve Drag-and-Drop API |
| **Arayüz & Çatı** | React + Vite | Bileşen tabanlı frontend mimarisi, durum yönetimi ve hızlı derleme |
| **Stil & Tasarım** | Tailwind CSS v4 (`@tailwindcss/vite`) | Responsive yerleşim ve utility-first modern arayüz stillendirmesi |
| **Programlama Dili** | JavaScript (ES6+) | Filtreleme, istatistik hesaplama, tarih işlemleri ve uygulama mantığı |
| **İkon Kütüphanesi** | `lucide-react` | Hafif ve modern SVG arayüz ikonları |
| **Veri Saklama** | Web Storage API (`LocalStorage`) | Sunucu gerektirmeden tarayıcıda kalıcı JSON veri yönetimi |
| **Kod Kalitesi** | ESLint | JavaScript ve React kod standartlarının denetlenmesi |
| **Yapay Zeka Ortamı** | **Google Antigravity** | Yapay zeka destekli geliştirme ortamı, bileşen üretimi ve yerel test |
| **Yapay Zeka Modeli** | **Gemini (Gemini Neon – Medium)** | Planlama, istem (prompt) tasarımı, kod üretimi, hata ayıklama ve dokümantasyon |
| **Sürüm Kontrolü** | Git & GitHub | Kod geçmişi takibi ve açık kaynak (public) depo yönetimi |
| **Yayınlama (Deploy)** | Netlify | GitHub entegrasyonu ile otomatik build ve canlı yayın (CI/CD) |

### Proje Klasör Yapısı
```text
kariyer-takip/
├── screenshots/
│   └── ekran-goruntusu.png       # Uygulama arayüz ekran görüntüsü
├── src/
│   ├── components/
│   │   ├── Header.jsx            # Üst bar, örnek veri sıfırlama ve yeni başvuru butonu
│   │   ├── StatsCards.jsx        # 4'lü KPI istatistik kartları
│   │   ├── FilterBar.jsx         # Arama kutusu ve çalışma şekli filtresi
│   │   ├── KanbanBoard.jsx       # 5 sütunlu Kanban panosu ve sürükle-bırak mantığı
│   │   ├── ApplicationCard.jsx   # Başvuru kartı, durum değiştirme ve silme/düzenleme
│   │   └── ApplicationModal.jsx  # Yeni başvuru ekleme / düzenleme modal formu
│   ├── data/
│   │   └── sampleApplications.js # İlk açılış örnek verileri ve sabit sütun tanımları
│   ├── App.jsx                   # Ana durum (state) ve LocalStorage senkronizasyonu
│   ├── index.css                 # Tailwind CSS v4 yapılandırması
│   └── main.jsx                  # React giriş noktası
├── package.json
└── vite.config.js
```

---

## 4. Kurulum Adımları

Projeyi kendi bilgisayarınızda çalıştırmak için sırasıyla şu adımları izleyin:

1. **Depoyu klonlayın:**
   ```bash
   git clone [https://github.com/ALIBERKO/kariyer-takip.git](https://github.com/ALIBERKO/kariyer-takip.git)
   cd kariyer-takip
   ```

2. **Bağımlılıkları yükleyin:**
   ```bash
   npm install
   ```

3. **Geliştirme sunucusunu başlatın:**
   ```bash
   npm run dev
   ```
   Terminalde verilen yerel adresi (varsayılan: `http://localhost:5173`) tarayıcınızda açın.

4. **Üretim (Production) derlemesi alın (isteğe bağlı):**
   ```bash
   npm run build
   ```

---

## 5. Yapay Zekanın Hangi Aşamalarda Nasıl Kullanıldığı

Bu projede **Google Antigravity** geliştirme ortamı ve **Gemini** (kod üretiminde **Gemini Neon – Medium** düşünme seviyesi) yazılım geliştirme sürecinin tüm aşamalarında aktif olarak kullanıldı:

1. **Fikir, Kapsam ve Veri Modeli Planlama (Gemini):** Proje fikrinin seçimi, 5 aşamalı Kanban akışının kurgulanması ve `LocalStorage` JSON veri şemasının tasarlanması.
2. **Etkili İstem (Prompt) Yazımı ve Kod Üretimi (Google Antigravity + Gemini Neon – Medium):** Çalışma dizini kuralları, Tailwind CSS v4 direktifleri, modüler bileşen mimarisi (`Header`, `StatsCards`, `FilterBar`, `KanbanBoard`, `ApplicationCard`, `ApplicationModal`) ve `try/catch` korumalı `LocalStorage` yönetimi net istemlerle tanımlanarak uygulama kodlarının üretilmesi.
3. **Kod Değerlendirme ve Yerel Doğrulama (Google Antigravity + Manuel Test):** Üretilen kodların `localhost` ve `npm run build` üzerinde test edilerek sürükle-bırak, filtreleme, KPI hesaplamaları ve veri kalıcılığının doğrulanması.
4. **Hata Ayıklama (Gemini):** Vite kurulum adımları, linter (`ESLint`) seçimi ve üst/alt proje dizini hedefleme süreçlerindeki yapılandırma sorunlarının çözülmesi.
5. **Dokümantasyon ve Yayın Süreci (Gemini):** `README.md` dokümantasyonunun hazırlanması, Git/GitHub sürüm kontrolü adımlarının uygulanması ve Netlify canlı yayın sürecinin tamamlanması.

---

## 6. Proje Çıktıları ve Kazanımlar

- **HTML Temelleri:** Semantik etiketler, form yapıları, tarih seçiciler ve HTML5 Drag-and-Drop API kullanımı uygulandı.
- **CSS & Kütüphane Geliştirme:** Tailwind CSS v4 (`@tailwindcss/vite`) kurulumu ve responsive 5 sütunlu Kanban arayüzü geliştirildi.
- **JavaScript & Kütüphaneler:** ES6+ dizi metotları (`filter`, `map`, `reduce`), tarih hesaplamaları, `LocalStorage` JSON yönetimi ve `lucide-react` entegrasyonu yapıldı.
- **React Temelleri:** Modüler bileşen mimarisi, `useState`/`useEffect` hook'ları, props akışı ve kontrollü form (controlled component) yapısı kuruldu.
- **Yapay Zeka Destekli Geliştirme:** Google Antigravity ve Gemini ile etkili istem yazma, üretilen kodu doğrulama, hata ayıklama ve sistematik dokümantasyon deneyimi kazanıldı.
- **Sürüm Kontrolü ve Canlı Yayın:** `.gitignore` yönetimi ve düzenli commit'lerle proje public GitHub deposuna aktarıldı ve Netlify üzerinde canlıya alındı.