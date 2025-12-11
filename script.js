document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. FITUR GALLERY POP-UP (LIGHTBOX) ---
    const modal = document.getElementById('lightbox');
    const modalImg = document.getElementById('img-modal');
    const captionText = document.getElementById('caption-modal');
    const closeBtn = document.querySelector('.close-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    // Loop untuk setiap item galeri agar bisa diklik
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            modal.style.display = "block"; // Munculkan modal
            
            // Ambil URL gambar dari elemen img di dalam div
            const imgSource = this.querySelector('img').src;
            modalImg.src = imgSource;
            
            // Ambil caption dari atribut data-caption
            const caption = this.getAttribute('data-caption');
            captionText.innerHTML = caption;
        });
    });

    // Fungsi tutup modal jika tombol X diklik
    closeBtn.addEventListener('click', () => {
        modal.style.display = "none";
    });

    // Fungsi tutup modal jika area hitam di luar gambar diklik
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    });

    // --- 2. FITUR MENCEGAH LIGHTBOX SAAT KLIK TOMBOL LINK ---
    // (Penting agar saat klik tombol, gambar tidak ikut membesar)
    const links = document.querySelectorAll('.btn-link');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.stopPropagation(); // Stop event klik agar tidak tembus ke parent (gallery-item)
        });
    });

    // --- 3. FITUR SMOOTH SCROLL ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId && targetId !== '#') {
                document.querySelector(targetId).scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});