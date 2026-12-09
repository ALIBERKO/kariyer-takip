# KariyerTakip — Staj & İş Başvuru Takip Panosu (Career CRM)

**KariyerTakip**, staj ve iş başvuru süreçlerini tek bir merkezden düzenli, görsel ve ölçülebilir şekilde yönetmek için geliştirilmiş, tarayıcı `LocalStorage` tabanlı modern bir **Web Uygulaması (Career CRM)** projesidir.

Kullanıcılar başvurularını 5 aşamalı Kanban panosu üzerinde takip edebilir, sürükle-bırak veya hızlı menülerle aşama güncelleyebilir, mülakat dönüş oranlarını anlık istatistik kartlarından izleyebilir ve çalışma şekline göre filtreleme yapabilir.

---

## Canlı Demo ve Proje Bağlantıları

| Kaynak | Bağlantı |
| :--- | :--- |
| **Canlı Uygulama (Netlify)** | [https://kariyer-takip.netlify.app/](https://kariyer-takip.netlify.app/) |
| **GitHub Deposu (Public)** | [https://github.com/ALIBERKO/kariyer-takip](https://github.com/ALIBERKO/kariyer-takip) |

---

## Uygulama Ekran Görüntüsü

![KariyerTakip Arayüzü](./screenshots/ekran-goruntusu.png)

---

## Temel Özellikler

* **Özet İstatistik Kartları (KPI):** Toplam başvuru sayısı, aktif mülakat/teknik süreç sayısı, alınan teklif sayısı ve sıfıra bölünme korumalı mülakata dönüş oranı (%).
* **Anlık Arama ve Filtreleme:** Şirket adı veya pozisyon başlığına göre anlık metin araması; *Tümü, Uzaktan, Hibrit, Ofis* seçeneklerine göre çalışma şekli filtresi.
* **5 Sütunlu Kanban Panosu:** `Başvuruldu`, `Mülakat`, `Teknik Test`, `Teklif` ve `Olumsuz` aşamaları arasında **HTML5 Sürükle-Bırak (Drag & Drop)** veya kart içi durum seçicisi ile anlık geçiş.
* **Başvuru Ekleme ve Düzenleme (CRUD Modal):** Yeni başvuru oluşturma, mevcut başvuruyu düzenleme, mülakat tarihi/not ekleme ve onaylı silme işlemi.
* **Kalıcı Yerel Veri (`LocalStorage`):** Tüm veriler `kariyer_takip_v1` anahtarıyla güvenli (`try/catch`) biçimde tarayıcıda saklanır. İlk açılışta 5 gerçekçi örnek başvuru yüklenir ve istenildiğinde tek tıkla sıfırlanabilir.
* **Duyarlı (Responsive) Tasarım:** Masaüstü ve mobil ekranlarda taşma olmadan çalışan modern arayüz.

---

## Kullanılan Teknolojiler ve Araçlar

| Kategori | Teknoloji / Araç | Kullanım Amacı |
| :--- | :--- | :--- |
| **Arayüz & Çatı** | React + Vite | Bileşen tabanlı modern frontend mimarisi ve hızlı geliştirme/derleme |
| **Stil & Tasarım** | Tailwind CSS v4 (`@tailwindcss/vite`) | Utility-first CSS yaklaşımı ile responsive ve tutarlı kurumsal tasarım |
| **İkon Kütüphanesi** | `lucide-react` | Hafif ve modern SVG arayüz ikonları |
| **Veri Saklama** | Web Storage API (`LocalStorage`) | Sunucu gerektirmeden tarayıcıda kalıcı JSON veri yönetimi |
| **Yapay Zeka Geliştirme Ortamı** | **Google Antigravity** | Yapay zeka destekli kod geliştirme, dosya/bileşen oluşturma ve yerel test |
| **Yapay Zeka Modeli** | **Gemini (Gemini Neon – Medium)** | Proje planlama, etkili istem (prompt) hazırlama, kod üretimi, hata ayıklama ve dokümantasyon |
| **Kod Kalitesi** | ESLint | JavaScript ve React kod standartlarının denetlenmesi |
| **Sürüm Kontrolü** | Git & GitHub | Kod geçmişi takibi ve açık kaynak (public) depo yönetimi |
| **Yayınlama (Deploy)** | Netlify | GitHub entegrasyonu ile otomatik build ve canlı yayın (CI/CD) |

### Proje Klasör Yapısı
```text
kariyer-takip/
├── screenshots/
│   └── ekran-goruntusu.png      # Uygulama arayüz ekran görüntüsü
├── src/
│   ├── components/
│   │   ├── Header.jsx           # Üst bar, örnek veri sıfırlama ve yeni başvuru butonu
│   │   ├── StatsCards.jsx       # 4'lü KPI istatistik kartları
│   │   ├── FilterBar.jsx        # Arama kutusu ve çalışma şekli filtresi
│   │   ├── KanbanBoard.jsx      # 5 sütunlu Kanban yapısı ve sürükle-bırak yönetimi
│   │   ├── ApplicationCard.jsx  # Tekil başvuru kartı ve hızlı durum kontrolleri
│   │   └── ApplicationModal.jsx # Ekleme / düzenleme formu penceresi
│   ├── data/
│   │   └── sampleApplications.js # İlk açılış örnek verileri ve sabit aşama tanımları
│   ├── App.jsx                  # Ana uygulama durumu (state) ve LocalStorage yönetimi
│   ├── index.css                # Tailwind CSS v4 yapılandırması
│   └── main.jsx                 # React giriş noktası
├── package.json
└── vite.config.js