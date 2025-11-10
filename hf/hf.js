// Header ve Footer'ı yükle
function loadComponent(componentPath, elementId) {
    fetch(componentPath)
        .then(response => {
            if (!response.ok) {
                throw new Error('Dosya bulunamadı: ' + componentPath);
            }
            return response.text();
        })
        .then(data => {
            document.getElementById(elementId).innerHTML = data;
            // Header yüklendikten sonra mobil menüyü aktif et
            setTimeout(initMobileMenu, 100); // Küçük bir gecikme ekleyelim
        })
        .catch(error => console.error('Yükleme hatası:', error));
}

// Mobil menü fonksiyonu - DÜZELTİLMİŞ VERSİYON
function initMobileMenu() {
    console.log('initMobileMenu çalıştı'); // Debug için
    
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    console.log('Hamburger:', hamburger); // Element bulunuyor mu?
    console.log('NavMenu:', navMenu); // Element bulunuyor mu?
    
    if (hamburger && navMenu) {
        // Mevcut event listener'ları temizle
        hamburger.replaceWith(hamburger.cloneNode(true));
        navMenu.replaceWith(navMenu.cloneNode(true));
        
        // Yeni elementleri seç
        const newHamburger = document.querySelector('.hamburger');
        const newNavMenu = document.querySelector('.nav-menu');
        
        newHamburger.addEventListener('click', function() {
            console.log('Hamburger tıklandı!'); // Debug
            newHamburger.classList.toggle('active');
            newNavMenu.classList.toggle('active');
            
            // Menü açıkken body scroll'unu engelle
            if (newNavMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = 'auto';
            }
        });

        // Menü linklerine tıklanınca menüyü kapat
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                newHamburger.classList.remove('active');
                newNavMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        });

        // ESC tuşu ile menüyü kapat
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && newNavMenu.classList.contains('active')) {
                newHamburger.classList.remove('active');
                newNavMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
        
        console.log('Mobil menü başarıyla kuruldu!');
    } else {
        console.error('Hamburger veya nav-menu elementi bulunamadı!');
    }
}

// Sayfa yüklendiğinde çalıştır
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM yüklendi, header ve footer yükleniyor...');
    loadComponent('./hf/header.html', 'header-container');
    loadComponent('./hf/footer.html', 'footer-container');
});