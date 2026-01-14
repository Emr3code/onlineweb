# 🛒 emr3code | Modern E-Ticaret Arayüzü (SPA)

Bu proje, herhangi bir Framework (React, Vue vb.) kullanılmadan, tamamen **HTML5**, **CSS3** ve **Saf (Vanilla) JavaScript** kullanılarak geliştirilmiş modern bir E-Ticaret arayüzüdür.

**Single Page Application (SPA)** mantığıyla çalışan proje, sayfa yenilenmeden hızlı ve akıcı bir kullanıcı deneyimi sunar.

![Project Status](https://img.shields.io/badge/Status-Completed-success?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

## 🌟 Öne Çıkan Özellikler

### 1. ⚡ Single Page Application (SPA) Mimarisi
- Sayfalar arası geçişte (Anasayfa -> Sepet -> Ayarlar) sayfa yenilenmez.
- JavaScript ile DOM manipülasyonu yapılarak içerik dinamik olarak değişir.
- Geçişler yumuşak animasyonlar (`fade-in`, `slide-up`) ile desteklenmiştir.

### 2. 🔍 Gelişmiş Arama ve Filtreleme
- **Canlı Arama:** Kullanıcı yazarken sonuçlar anlık olarak filtrelenir ve "Autocomplete" benzeri bir liste sunulur.
- **Kategori ve Fiyat:** Ürünler kategorilerine ve fiyat aralığına göre (Slider ile) filtrelenebilir.
- **Kırılım Önleme:** Arama yapılırken veya kategori değişirken geçişler animasyonludur, göz yormaz.

### 3. 🛍️ Dinamik Sepet Yönetimi
- **State Management:** Sepet verileri merkezi bir `state` objesinde tutulur.
- Ürün ekleme, çıkarma ve toplam tutar hesaplama işlemleri anlık gerçekleşir.
- Sepet boşken ve doluyken farklı arayüzler (Empty State) gösterilir.

### 4. 🎨 Modern UI/UX ve Responsive Tasarım
- **Karanlık/Aydınlık Mod:** CSS değişkenleri (`:root`) kullanılarak tek tıkla tema değişimi.
- **Responsive Yapı:** Mobil cihazlarda menüler yatay kaydırılabilir hale gelir (`scroll-snap`), arama çubuğu ve grid yapısı ekran boyutuna göre otomatik şekil alır.
- **Toast Bildirimleri:** İşlem yapıldığında sağ üstten kayarak gelen özel bildirim sistemi.

### 5. ⚙️ Profil ve Ayarlar
- Kullanıcı ismi ve e-posta adresi güncellenebilir.
- Yapılan değişiklikler anlık olarak Header ve Profil kartına yansır.

---

## 🛠️ Kullanılan Teknolojiler

| Teknoloji | Açıklama |
| --- | --- |
| **HTML5** | Semantik etiket yapısı (`header`, `main`, `aside`, `section`). |
| **CSS3** | Flexbox, Grid Layout, CSS Variables, Keyframe Animasyonları, Media Queries. |
| **JavaScript (ES6+)** | Arrow Functions, Object Literals, Array Methods (`filter`, `map`, `reduce`), DOM API. |

---

## 📂 Proje Yapısı

```text
emr3code-ecommerce/
│
├── index.html      # Ana HTML iskeleti ve şablonlar
├── style.css       # Tüm tasarımsal özellikler ve responsive kurallar
├── script.js       # Uygulama motoru (State, Event Listeners, Render Logic)
└── README.md       # Proje dokümantasyonu
```

## 👨‍💻 Geliştirici
**Recep Emre Kayapınar (emr3code) Software Development Student**

*Bu proje, modern Frontend geliştirme tekniklerini, algoritma kurma becerisini ve saf JavaScript'in gücünü göstermek amacıyla geliştirilmiştir.*
