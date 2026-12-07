/* ==========================================================================
   MAIN JAVASCRIPT - UJANG RONI SANJAYA PORTFOLIO (SPA)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initMobileMenu();
    initInteractiveGreeting();
    initScrollSpy();
    initScrollReveal();
    initProjectFilter();
    initProjectModal();
    initContactForm();
});

/* --------------------------------------------------------------------------
   1. DARK / LIGHT MODE TOGGLE (Default: Dark Mode)
   -------------------------------------------------------------------------- */
function initThemeToggle() {
    const themeToggleBtn = document.getElementById('theme-toggle');
    if (!themeToggleBtn) return;

    themeToggleBtn.addEventListener('click', () => {
        const htmlEl = document.documentElement;
        const isDark = htmlEl.classList.toggle('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
}

/* --------------------------------------------------------------------------
   2. HAMBURGER MOBILE MENU
   -------------------------------------------------------------------------- */
function initMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const openIcon = document.getElementById('menu-open-icon');
    const closeIcon = document.getElementById('menu-close-icon');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    if (!menuToggle || !mobileMenu) return;

    const setMenuState = (isOpen) => {
        mobileMenu.classList.toggle('hidden', !isOpen);
        openIcon.classList.toggle('hidden', isOpen);
        closeIcon.classList.toggle('hidden', !isOpen);
        menuToggle.setAttribute('aria-expanded', String(isOpen));
    };

    menuToggle.addEventListener('click', () => {
        const isCurrentlyClosed = mobileMenu.classList.contains('hidden');
        setMenuState(isCurrentlyClosed);
    });

    mobileLinks.forEach((link) => {
        link.addEventListener('click', () => setMenuState(false));
    });

    document.addEventListener('click', (event) => {
        const header = document.getElementById('navbar');
        if (header && !header.contains(event.target) && !mobileMenu.classList.contains('hidden')) {
            setMenuState(false);
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
            setMenuState(false);
        }
    });
}

/* --------------------------------------------------------------------------
   3. INTERACTIVE HERO GREETING
   -------------------------------------------------------------------------- */
function initInteractiveGreeting() {
    const pill = document.getElementById('greeting-pill');
    const textEl = document.getElementById('greeting-text');
    if (!pill || !textEl) return;

    const greetings = [
        'Halo! Selamat datang di portofolio saya',
        'Mahasiswa Sistem Informasi • Mobile & Web Enthusiast',
        'Siap berkolaborasi membangun solusi digital berdampak',
        'Mari wujudkan ide aplikasi Anda bersama saya!'
    ];
    let index = 0;

    pill.addEventListener('click', () => {
        index = (index + 1) % greetings.length;
        textEl.textContent = greetings[index];
    });
}

/* --------------------------------------------------------------------------
   4. SCROLL SPY (ACTIVE NAVBAR LINK)
   -------------------------------------------------------------------------- */
function initScrollSpy() {
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    if (!sections.length || !navLinks.length) return;

    const updateActiveLink = () => {
        const isAtBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 20;
        if (isAtBottom) {
            const lastId = sections[sections.length - 1].getAttribute('id');
            navLinks.forEach((link) => {
                link.classList.toggle('active', link.getAttribute('href') === `#${lastId}`);
            });
            return;
        }

        const scrollPosition = window.scrollY + 140;

        sections.forEach((section) => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPosition >= top && scrollPosition < top + height) {
                navLinks.forEach((link) => {
                    const isMatch = link.getAttribute('href') === `#${id}`;
                    link.classList.toggle('active', isMatch);
                });
            }
        });
    };

    window.addEventListener('scroll', updateActiveLink, { passive: true });
    updateActiveLink();
}

/* --------------------------------------------------------------------------
   5. SCROLL REVEAL ANIMATION
   -------------------------------------------------------------------------- */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');
    if (!revealElements.length) return;

    if (!('IntersectionObserver' in window)) {
        revealElements.forEach((el) => el.classList.add('is-visible'));
        return;
    }

    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealElements.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   6. PROJECT CATEGORY FILTER
   -------------------------------------------------------------------------- */
function initProjectFilter() {
    const filterButtons = document.querySelectorAll('#project-filters .filter-btn');
    const projectCards = document.querySelectorAll('#projects-grid .project-card');
    if (!filterButtons.length || !projectCards.length) return;

    filterButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const selectedCategory = button.dataset.filter;

            // Update active button state
            filterButtons.forEach((btn) => btn.classList.remove('active'));
            button.classList.add('active');

            // Filter cards with subtle fade-in
            projectCards.forEach((card) => {
                const cardCategory = card.dataset.category;
                const shouldShow = selectedCategory === 'All' || cardCategory === selectedCategory;

                card.classList.remove('fade-in');
                if (shouldShow) {
                    card.classList.remove('is-hidden');
                    // Trigger reflow so fade-in animation replays cleanly
                    void card.offsetWidth;
                    card.classList.add('fade-in');
                } else {
                    card.classList.add('is-hidden');
                }
            });
        });
    });
}

/* --------------------------------------------------------------------------
   7. PROJECT DETAIL MODAL
   -------------------------------------------------------------------------- */
const PROJECTS_DATA = {
    'taskflow-mobile': {
        title: 'TaskFlow Mobile',
        subtitle: 'Aplikasi Manajemen Tugas & Produktivitas',
        category: 'Mobile App',
        image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1000&q=80',
        description:
            'TaskFlow Mobile adalah aplikasi mobile lintas platform yang dirancang untuk membantu pengguna mengatur jadwal harian, menetapkan prioritas tugas, serta memantau progres pekerjaan secara real-time dengan dukungan sinkronisasi basis data relasional.',
        features: [
            'Manajemen daftar tugas dengan kategori prioritas (Tinggi, Sedang, Rendah).',
            'Notifikasi pengingat tenggat waktu otomatis sebelum deadline berakhir.',
            'Pelacakan progres kerja mingguan dan sinkronisasi data ke basis data MySQL.'
        ],
        tech: ['Flutter', 'MySQL']
    },
    'pos-desktop': {
        title: 'Sistem Kasir & Inventori Toko',
        subtitle: 'POS Desktop',
        category: 'Desktop & DB',
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=80',
        description:
            'Aplikasi Point of Sale (POS) berbasis desktop yang dibangun untuk mempermudah operasional toko ritel dalam mencatat transaksi penjualan, memantau ketersediaan stok barang secara otomatis, dan menyusun laporan keuangan harian.',
        features: [
            'Pencatatan transaksi penjualan cepat dengan kalkulasi total dan kembalian otomatis.',
            'Pembaruan stok inventori secara langsung setiap kali terjadi transaksi atau restock.',
            'Rekapitulasi laporan penjualan harian dan bulanan berbasis MySQL.'
        ],
        tech: ['Java', 'MySQL']
    },
    'finance-tracker': {
        title: 'Personal Finance Tracker Web',
        subtitle: 'Aplikasi Manajemen Keuangan Pribadi',
        category: 'Web Development',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
        description:
            'Aplikasi web responsif untuk membantu mahasiswa maupun pekerja muda mencatat arus kas pribadi, mengelompokkan pos pengeluaran bulanan, dan memantau kesehatan anggaran melalui tampilan visual yang informatif.',
        features: [
            'Pencatatan pemasukan dan pengeluaran berdasarkan kategori kebutuhan.',
            'Ringkasan saldo otomatis dan persentase alokasi anggaran bulanan.',
            'Antarmuka web responsif yang nyaman diakses melalui desktop maupun smartphone.'
        ],
        tech: ['HTML', 'Tailwind CSS', 'JavaScript']
    },
    'student-attendance': {
        title: 'Student Attendance Mobile App',
        subtitle: 'Prototipe Aplikasi Absensi Mahasiswa',
        category: 'Mobile App',
        image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80',
        description:
            'Prototipe aplikasi mobile presensi perkuliahan yang dirancang untuk menyederhanakan pencatatan kehadiran mahasiswa, menampilkan persentase kehadiran per mata kuliah, dan menyimpan riwayat pertemuan secara terstruktur.',
        features: [
            'Check-in presensi mahasiswa per sesi mata kuliah dengan validasi waktu.',
            'Rekap persentase kehadiran otomatis untuk memantau batas minimal absensi.',
            'Riwayat jadwal dan log kehadiran yang mudah ditelusuri.'
        ],
        tech: ['Flutter', 'JavaScript']
    },
    'cli-simulator': {
        title: 'Algoritma & Struktur Data CLI Simulator',
        subtitle: 'Simulasi Antrean & Pengurutan Data Berbasis Konsol',
        category: 'Desktop & DB',
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80',
        description:
            'Program berbasis konsol (Command-Line Interface) yang mengimplementasikan konsep struktur data antrean (Queue) dan algoritma pengurutan (Sorting) untuk mensimulasikan alur layanan pelanggan serta optimasi pemrosesan data dasar.',
        features: [
            'Simulasi antrean layanan (enqueue & dequeue) dengan estimasi waktu tunggu.',
            'Implementasi algoritma pengurutan data untuk pencarian dan penyajian terstruktur.',
            'Menu konsol interaktif dengan eksekusi memori yang ringan dan cepat.'
        ],
        tech: ['C++']
    }
};

function initProjectModal() {
    const modal = document.getElementById('project-modal');
    const backdrop = document.getElementById('modal-backdrop');
    const closeIconBtn = document.getElementById('modal-close');
    const closeFooterBtn = document.getElementById('modal-close-btn');
    const discussBtn = document.getElementById('modal-discuss-btn');
    const cards = document.querySelectorAll('#projects-grid .project-card');

    if (!modal || !cards.length) return;

    const modalImage = document.getElementById('modal-image');
    const modalCategory = document.getElementById('modal-category');
    const modalTitle = document.getElementById('modal-title');
    const modalSubtitle = document.getElementById('modal-subtitle');
    const modalDescription = document.getElementById('modal-description');
    const modalFeatures = document.getElementById('modal-features');
    const modalTech = document.getElementById('modal-tech');

    const openModal = (projectId) => {
        const project = PROJECTS_DATA[projectId];
        if (!project) return;

        modalImage.src = project.image;
        modalImage.alt = `Preview ${project.title}`;
        modalCategory.textContent = project.category;
        modalTitle.textContent = project.title;
        modalSubtitle.textContent = project.subtitle;
        modalDescription.textContent = project.description;

        modalFeatures.innerHTML = '';
        project.features.forEach((feature) => {
            const li = document.createElement('li');
            li.className = 'flex items-start gap-2.5';
            li.innerHTML = `
                <svg class="w-4 h-4 text-indigo-500 shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <span></span>
            `;
            li.querySelector('span').textContent = feature;
            modalFeatures.appendChild(li);
        });

        modalTech.innerHTML = '';
        project.tech.forEach((item) => {
            const badge = document.createElement('span');
            badge.className = 'px-3 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200/70 dark:border-indigo-500/20 text-indigo-700 dark:text-indigo-300 text-xs font-semibold';
            badge.textContent = item;
            modalTech.appendChild(badge);
        });

        modal.classList.remove('hidden');
        modal.classList.add('is-open');
        document.body.classList.add('overflow-hidden');
        closeIconBtn.focus();
    };

    const closeModal = () => {
        modal.classList.remove('is-open');
        modal.classList.add('hidden');
        document.body.classList.remove('overflow-hidden');
    };

    cards.forEach((card) => {
        card.addEventListener('click', () => openModal(card.dataset.projectId));
        card.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                openModal(card.dataset.projectId);
            }
        });
    });

    [backdrop, closeIconBtn, closeFooterBtn, discussBtn].forEach((el) => {
        if (el) el.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal.classList.contains('is-open')) {
            closeModal();
        }
    });
}

/* --------------------------------------------------------------------------
   8. CONTACT FORM VALIDATION & SUCCESS NOTIFICATION
   -------------------------------------------------------------------------- */
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const messageInput = document.getElementById('contact-message');

    const errorName = document.getElementById('error-name');
    const errorEmail = document.getElementById('error-email');
    const errorMessage = document.getElementById('error-message');

    const successBanner = document.getElementById('form-success');
    const successDetail = document.getElementById('form-success-detail');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const setFieldError = (input, errorEl, message) => {
        if (message) {
            errorEl.textContent = message;
            errorEl.classList.remove('hidden');
            input.classList.add('border-rose-500', 'focus:border-rose-500', 'focus:ring-rose-500/40');
            input.classList.remove('border-slate-200', 'dark:border-slate-800');
        } else {
            errorEl.textContent = '';
            errorEl.classList.add('hidden');
            input.classList.remove('border-rose-500', 'focus:border-rose-500', 'focus:ring-rose-500/40');
            input.classList.add('border-slate-200', 'dark:border-slate-800');
        }
    };

    const validateForm = () => {
        let isValid = true;
        const nameVal = nameInput.value.trim();
        const emailVal = emailInput.value.trim();
        const messageVal = messageInput.value.trim();

        if (nameVal.length < 2) {
            setFieldError(nameInput, errorName, 'Nama lengkap minimal terdiri dari 2 karakter.');
            isValid = false;
        } else {
            setFieldError(nameInput, errorName, '');
        }

        if (!emailRegex.test(emailVal)) {
            setFieldError(emailInput, errorEmail, 'Masukkan alamat email yang valid (contoh: nama@email.com).');
            isValid = false;
        } else {
            setFieldError(emailInput, errorEmail, '');
        }

        if (messageVal.length < 10) {
            setFieldError(messageInput, errorMessage, 'Pesan minimal terdiri dari 10 karakter.');
            isValid = false;
        } else {
            setFieldError(messageInput, errorMessage, '');
        }

        return isValid;
    };

    // Clear field errors interactively as user types
    [
        [nameInput, errorName],
        [emailInput, errorEmail],
        [messageInput, errorMessage]
    ].forEach(([input, errorEl]) => {
        input.addEventListener('input', () => {
            if (!errorEl.classList.contains('hidden')) {
                setFieldError(input, errorEl, '');
            }
        });
    });

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        successBanner.classList.add('hidden');
        successBanner.classList.remove('flex');

        if (!validateForm()) return;

        const senderName = nameInput.value.trim();
        successDetail.textContent = `Terima kasih, ${senderName}! Pesan Anda telah tercatat. Saya akan segera menghubungi Anda kembali.`;
        successBanner.classList.remove('hidden');
        successBanner.classList.add('flex');

        form.reset();
    });
}
