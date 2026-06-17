document.addEventListener("DOMContentLoaded", () => {
    // Mobil Hamburger Menü Kontrolü
    const hamburgerMenu = document.getElementById("hamburgerMenu");
    const navLinks = document.getElementById("navLinks");

    if (hamburgerMenu && navLinks) {
        hamburgerMenu.addEventListener("click", () => {
            navLinks.classList.toggle("mobile-active");
            
            // Hamburger çizgilerinin X işaretine dönüşme animasyonu
            const spans = hamburgerMenu.getElementsByTagName("span");
            if(navLinks.classList.contains("mobile-active")) {
                spans[0].style.transform = "rotate(-45deg) translate(-5px, 6px)";
                spans[1].style.opacity = "0";
                spans[2].style.transform = "rotate(45deg) translate(-5px, -6px)";
            } else {
                spans[0].style.transform = "none";
                spans[1].style.opacity = "1";
                spans[2].style.transform = "none";
            }
        });
    }

    // İletişim Sayfası Form Doğrulama Simülasyonu
    const eczForm = document.getElementById("eczAnaForm");
    if (eczForm) {
        eczForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const adSoyad = document.getElementById("txtAdSoyad").value.trim();
            const mesaj = document.getElementById("txtMesaj").value.trim();

            if (adSoyad === "" || mesaj.length < 10) {
                alert("Lütfen zorunlu alanları eksiksiz ve mesajınızı en az 10 karakter olacak şekilde doldurunuz.");
            } else {
                alert(`Teşekkürler Sayın ${adSoyad}, mesajınız simüle edilerek holding veri tabanına başarıyla ulaştırıldı.`);
                eczForm.reset();
            }
        });
    }
});
