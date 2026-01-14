// --- 1. UYGULAMA VERİLERİ VE DURUMU (STATE) ---
const state = {
    products: [],
    cart: [],
    filter: {
        category: 'all',
        maxPrice: 50000,
        search: ''
    }
};

// Örnek Ürün Veritabanı
// --- GERÇEK GÖRSELLİ ÜRÜN VERİTABANI ---
// --- GÜNCELLENMİŞ GERÇEK ÜRÜN GÖRSELLERİ ---
// --- YENİLENMİŞ GERÇEK ÜRÜN GÖRSELLERİ ---
const rawProducts = [
    { 
        id: 1, 
        name: "MacBook Pro M2", 
        price: 42000, 
        category: "Teknoloji", 
        // Yeni Macbook Görseli (Daha net)
        img: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=600&q=80" 
    },
    { 
        id: 2, 
        name: "iPhone 15 Pro", 
        price: 38000, 
        category: "Teknoloji", 
        img: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=600&q=80" 
    },
    { 
        id: 3, 
        name: "Deri Ceket", 
        price: 2500, 
        category: "Giyim", 
        img: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=600&q=80" 
    },
    { 
        id: 4, 
        name: "Sony Kulaklık", 
        price: 9000, 
        category: "Teknoloji", 
        img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80" 
    },
    { 
        id: 5, 
        name: "RGB Mekanik Klavye", 
        price: 1850, 
        category: "Oyun", 
        // Yeni Klavye Görseli (Renkli Işıklı)
        img: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=600&q=80" 
    },
    { 
        id: 6, 
        name: "Nike Air Max", 
        price: 3200, 
        category: "Giyim", 
        img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80" 
    },
    { 
        id: 7, 
        name: "Gümüş Kolye", 
        price: 450, 
        category: "Aksesuar", 
        // Yeni Kolye Görseli (Daha belirgin zincir)
        img: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80" 
    },
    { 
        id: 8, 
        name: "PlayStation 5", 
        price: 18000, 
        category: "Oyun", 
        img: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=600&q=80" 
    },
    { 
        id: 9, 
        name: "Oyuncu Faresi", 
        price: 1200, 
        category: "Oyun", 
        img: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=600&q=80" 
    },
    { 
        id: 10, 
        name: "Akıllı Saat", 
        price: 5000, 
        category: "Aksesuar", 
        img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80" 
    },
    { 
        id: 11, 
        name: "Oyun Koltuğu", 
        price: 7500, 
        category: "Oyun", 
        // Yeni Koltuk Görseli (Oyun odası konseptli)
        img: "https://images.unsplash.com/photo-1616400619175-5beda3a17896?auto=format&fit=crop&w=600&q=80" 
    },
    { 
        id: 12, 
        name: "Güneş Gözlüğü", 
        price: 800, 
        category: "Aksesuar", 
        img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80" 
    }
];

// --- 2. UYGULAMA MOTORU (APP ENGINE) ---
const app = {
    init: function() {
        state.products = rawProducts;
        this.renderProducts();
        this.setupEventListeners();
    },

    // --- BİLDİRİM SİSTEMİ (TOAST) ---
    notify: function(message, type = 'success') {
        const container = document.getElementById('notification-container');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const icon = type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation';
        
        toast.innerHTML = `
            <span><i class="fa-solid ${icon}"></i> &nbsp; ${message}</span>
            <i class="fa-solid fa-xmark" style="cursor:pointer" onclick="this.parentElement.remove()"></i>
        `;

        container.appendChild(toast);

        // 3 saniye sonra otomatik sil
        setTimeout(() => {
            toast.style.animation = 'slideOutRight 0.5s ease forwards';
            setTimeout(() => toast.remove(), 500);
        }, 3000);
    },

    // --- SAYFA YÖNETİMİ (ROUTING) ---
    navigate: function(pageId) {
        // Tüm sayfaları gizle
        document.querySelectorAll('.page-section').forEach(section => {
            section.classList.remove('active');
            section.classList.add('hidden');
        });

        // İstenen sayfayı göster
        const target = document.getElementById(pageId + '-page');
        if (target) {
            target.classList.remove('hidden');
            target.classList.add('active');
        }

        // Sidebar sadece anasayfada görünsün
        const sidebar = document.getElementById('sidebar');
        if (sidebar) {
            sidebar.style.display = (pageId === 'home') ? 'block' : 'none';
        }

        // Eğer sepet sayfasına gidildiyse sepeti çiz
        if (pageId === 'cart') {
            this.renderCartPage();
        }

        // Açık menüleri kapat
        document.querySelector('.dropdown-menu').classList.remove('active');
        document.querySelector('.search-results').classList.remove('active');
    },

    // --- ÜRÜN LİSTELEME ---
    renderProducts: function() {
        const grid = document.getElementById('productGrid');
        grid.innerHTML = '';

        const filtered = state.products.filter(p => {
            const matchesCategory = state.filter.category === 'all' || p.category === state.filter.category;
            const matchesPrice = p.price <= state.filter.maxPrice;
            const matchesSearch = p.name.toLowerCase().includes(state.filter.search.toLowerCase());
            return matchesCategory && matchesPrice && matchesSearch;

            
        });

        document.getElementById('resultCount').textContent = `${filtered.length} ürün bulundu`;

        if (filtered.length === 0) {
            grid.innerHTML = '<div class="empty-state" style="grid-column:1/-1"><p>Aradığınız kriterlere uygun ürün bulunamadı.</p></div>';
            return;
        }

        filtered.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
<img src="${product.img}" 
     alt="${product.name}" 
     class="card-img" 
     onerror="this.onerror=null; this.src='https://placehold.co/600x400?text=Resim+Yok';">
                <div class="card-body">
                    <div class="card-title">${product.name}</div>
                    <div class="card-cat">${product.category}</div>
                    <div class="card-footer">
                        <div class="card-price">${product.price.toLocaleString('tr-TR')} TL</div>
                        <button class="add-btn" onclick="app.addToCart(${product.id})" title="Sepete Ekle">
                            <i class="fa-solid fa-plus"></i>
                        </button>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });
    },

    // --- SEPET İŞLEMLERİ ---
    addToCart: function(productId) {
        const product = state.products.find(p => p.id === productId);
        state.cart.push(product);
        document.getElementById('cartCount').innerText = state.cart.length;
        this.notify(`${product.name} sepete eklendi!`, 'success');
    },

    renderCartPage: function() {
        const cartPage = document.getElementById('cart-page');
        
        if (state.cart.length === 0) {
            cartPage.innerHTML = `
                <div class="section-header"><h2>Alışveriş Sepetim</h2></div>
                <div class="empty-state">
                    <i class="fa-solid fa-cart-arrow-down"></i>
                    <p>Sepetiniz şu an boş.</p>
                    <button onclick="app.navigate('home')" class="primary-btn">Alışverişe Başla</button>
                </div>
            `;
            return;
        }

        const total = state.cart.reduce((sum, item) => sum + item.price, 0);

        let html = `<div class="section-header"><h2>Alışveriş Sepetim (${state.cart.length} Ürün)</h2></div>
                    <div class="cart-layout">
                        <div class="cart-items">`;
        
        state.cart.forEach((item, index) => {
            html += `
                <div class="cart-item">
                    <img src="${item.img}" alt="${item.name}">
                    <div class="item-details">
                        <h4>${item.name}</h4>
                        <p>${item.price.toLocaleString('tr-TR')} TL</p>
                    </div>
                    <button class="remove-btn" onclick="app.removeFromCart(${index})" title="Sepetten Çıkar">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            `;
        });

        html += `</div>
                 <div class="cart-summary">
                    <h3>Sipariş Özeti</h3>
                    <div class="divider"></div>
                    <div class="summary-row"><span>Ara Toplam</span><span>${total.toLocaleString('tr-TR')} TL</span></div>
                    <div class="summary-row"><span>Kargo</span><span>Ücretsiz</span></div>
                    <div class="summary-row total-row">
                        <span>Toplam</span>
                        <span style="color:var(--accent-color)">${total.toLocaleString('tr-TR')} TL</span>
                    </div>
                    <button class="checkout-btn" onclick="app.checkout()">Siparişi Tamamla</button>
                 </div>
                 </div>`;

        cartPage.innerHTML = html;
    },

    removeFromCart: function(index) {
        state.cart.splice(index, 1);
        document.getElementById('cartCount').innerText = state.cart.length;
        this.renderCartPage();
        this.notify('Ürün sepetten çıkarıldı', 'error');
    },

    checkout: function() {
        if(confirm("Siparişi onaylıyor musunuz?")) {
            state.cart = [];
            document.getElementById('cartCount').innerText = '0';
            this.notify('Siparişiniz başarıyla alındı! Teşekkürler.', 'success');
            setTimeout(() => { this.navigate('home'); }, 2000);
        }
    },

    // --- AYARLAR VE PROFİL ---
    saveSettings: function() {
        const nameInput = document.getElementById('inputName');
        const emailInput = document.getElementById('inputEmail');

        // Basit Doğrulama
        if (!nameInput || nameInput.value.trim() === "") {
            this.notify("İsim alanı boş bırakılamaz!", "error");
            return;
        }

        const newName = nameInput.value;

        // 1. Sağ üstteki ismi güncelle
        const headerName = document.querySelector('.user-name');
        if(headerName) headerName.textContent = newName;

        // 2. Profil kartındaki ismi güncelle
        const profileDisplay = document.getElementById('profileNameDisplay');
        if(profileDisplay) profileDisplay.textContent = newName;

        // 3. Bildirim ve Buton Efekti
        this.notify("Profil bilgileri başarıyla güncellendi!", "success");
        
        const saveBtn = document.querySelector('.save-btn');
        const originalText = saveBtn.textContent;
        saveBtn.textContent = "Kaydedildi ✓";
        saveBtn.style.background = "#2ecc71";
        
        setTimeout(() => {
            saveBtn.textContent = originalText;
            saveBtn.style.background = ""; // Orijinal renge dön
        }, 2000);
    },

    // --- FİLTRELEME ---
// ... script.js içindeki filterByCategory fonksiyonunu bununla değiştir ...

    filterByCategory: function(category, element) {
        const grid = document.getElementById('productGrid');

        // 1. Önce listeyi yavaşça kaybet (Fade Out)
        grid.classList.add('fade-out');

        // 2. Görsel olarak butonun aktifliğini hemen değiştir (Beklemeye gerek yok)
        document.querySelectorAll('.filter-group li').forEach(li => li.classList.remove('active-filter'));
        element.classList.add('active-filter');

        // 3. Animasyon süresi kadar bekle (300ms), sonra içeriği değiştir
        setTimeout(() => {
            state.filter.category = category;
            
            // Ürünleri yeni kategoriye göre çiz
            this.renderProducts();
            
            // Eğer başka sayfadaysak anasayfaya dön
            this.navigate('home');

            // 4. Listeyi yavaşça geri getir (Fade In)
            // Kısa bir gecikme daha ver ki tarayıcı render işlemini yakalasın
            requestAnimationFrame(() => {
                grid.classList.remove('fade-out');
            });
            
        }, 300); // CSS transition süresiyle (0.4s) uyumlu olması için 300-400ms ideal
    },

    // ... diğer kodlar aynı kalacak ...

    // --- OLAY DİNLEYİCİLERİ (EVENT LISTENERS) ---
    setupEventListeners: function() {
        // Arama Kutusu
        const searchInput = document.getElementById('searchInput');
        const searchResults = document.getElementById('searchResults');
        
        searchInput.addEventListener('keyup', (e) => {
            const query = e.target.value;
            state.filter.search = query;
            
            if(query.length > 1) {
                searchResults.classList.add('active');
                const list = document.getElementById('resultsList');
                list.innerHTML = '';
                
                const matches = state.products.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));
                
                if(matches.length === 0) {
                    list.innerHTML = '<li style="color:var(--text-muted)">Sonuç bulunamadı.</li>';
                } else {
                    matches.slice(0, 5).forEach(m => {
                        const li = document.createElement('li');
                        li.innerHTML = `<span>${m.name}</span> <b>${m.price} TL</b>`;
                        li.onclick = () => {
                            state.filter.search = m.name;
                            this.renderProducts();
                            searchResults.classList.remove('active');
                            searchInput.value = m.name;
                        };
                        list.appendChild(li);
                    });
                }
            } else {
                searchResults.classList.remove('active');
            }

            if(e.key === 'Enter') {
                this.renderProducts();
                searchResults.classList.remove('active');
            }
        });

        // Fiyat Slider
        const priceRange = document.getElementById('priceRange');
        if(priceRange) {
            priceRange.addEventListener('input', (e) => {
                state.filter.maxPrice = e.target.value;
                document.getElementById('priceValue').innerText = `${parseInt(e.target.value).toLocaleString('tr-TR')} TL`;
                this.renderProducts();
            });
        }

        // Dropdown Menü Aç/Kapa
        const userMenu = document.getElementById('userMenuTrigger');
        if(userMenu) {
            userMenu.addEventListener('click', (e) => {
                e.stopPropagation(); // Tıklamayı yukarı taşıma
                document.querySelector('.dropdown-menu').classList.toggle('active');
            });
        }

        // Boşluğa tıklayınca menüleri kapat
        document.addEventListener('click', () => {
            const dropdown = document.querySelector('.dropdown-menu');
            if(dropdown) dropdown.classList.remove('active');
            
            const searchRes = document.querySelector('.search-results');
            if(searchRes) searchRes.classList.remove('active');
        });
        
        // Tema Değiştirici
        const themeBtn = document.getElementById('themeToggle');
        if(themeBtn) {
            themeBtn.addEventListener('click', () => {
                const current = document.documentElement.getAttribute('data-theme');
                const target = current === 'dark' ? 'light' : 'dark';
                document.documentElement.setAttribute('data-theme', target);
                
                const icon = themeBtn.querySelector('i');
                if(target === 'dark') {
                    icon.classList.remove('fa-moon');
                    icon.classList.add('fa-sun');
                } else {
                    icon.classList.remove('fa-sun');
                    icon.classList.add('fa-moon');
                }
            });
        }
    }
};

// Uygulamayı Başlat
document.addEventListener('DOMContentLoaded', () => app.init());