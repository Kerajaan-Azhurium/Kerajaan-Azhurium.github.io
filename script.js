document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    const header = document.getElementById('main-header');
    
    // Elemen untuk Efek Paralaks
    const heroContent = document.querySelector('.hero-content');
    
    // Elemen untuk Auto-Scroll (Majelis Kristal)
    const dewanGrid = document.querySelector('.dewan-grid');
    const scrollInterval = 5000; // Interval 5 detik (5000 milidetik)


    // 1. Logika Toggle Menu (untuk Responsif/Mobile)
    menuToggle.addEventListener('click', function() {
        mainNav.classList.toggle('active');
        // Ganti ikon menu
        menuToggle.textContent = mainNav.classList.contains('active') ? '✖' : '☰';
    });
    
    // 2. Logika Scroll Header dan Paralaks
    window.addEventListener('scroll', function() {
        let scrollPosition = window.scrollY;

        // Tambahkan kelas untuk efek header saat scroll
        if (scrollPosition > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Efek Paralaks Ringan 
        if (heroContent) {
            // Konten bergerak 30% dari scroll position
            heroContent.style.transform = `translateY(${scrollPosition * 0.3}px)`;
            
            // Opsional: Batasi pergerakan agar tidak hilang
            if (scrollPosition > window.innerHeight * 0.5) {
                heroContent.style.transform = `translateY(${window.innerHeight * 0.5 * 0.3}px)`;
            }
        }
    });

    // 3. Logika Auto-Scroll Horizontal (Carousel) yang Responsif Berbasis Indeks
    if (dewanGrid && dewanGrid.children.length > 0) {
        
        const cardGap = 30; // Gap antar kartu (sesuai properti CSS di .dewan-grid)
        const totalCards = dewanGrid.children.length; // Total kartu yang ada (3 anggota dewan)
        
        // Gunakan indeks kartu saat ini (0 = kartu pertama)
        let currentCardIndex = 0; 
        
        // Fungsi untuk melakukan scroll satu kartu ke kanan
        const autoScroll = () => {
            
            // 1. Tentukan indeks kartu berikutnya menggunakan Modulo (%) untuk looping
            // Jika currentCardIndex 2, maka nextIndex = (2+1) % 3 = 0 (kembali ke awal)
            let nextIndex = (currentCardIndex + 1) % totalCards;
            
            // 2. Ambil elemen kartu target
            const targetCard = dewanGrid.children[nextIndex];

            // 3. Hitung posisi scroll yang diperlukan (scrollOffset)
            // .offsetLeft memberikan jarak dari tepi container ke tepi kiri kartu. 
            // Kita kurangi dengan cardGap agar kartu terlihat pas, tidak ada ruang kosong di kiri.
            const scrollOffset = targetCard.offsetLeft - cardGap; 
            
            // 4. Update indeks saat ini
            currentCardIndex = nextIndex;

            // 5. Terapkan scroll dengan animasi halus (smooth)
            dewanGrid.scrollTo({
                left: scrollOffset,
                behavior: 'smooth' 
            });
        };

        // Mulai interval auto-scroll
        setInterval(autoScroll, scrollInterval);
    }
});