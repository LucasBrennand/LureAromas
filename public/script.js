document.addEventListener('DOMContentLoaded', function () {

    // ===============================
    // HAMBURGER MENU
    // ===============================
    const hamburgerToggle = document.querySelector('.hamburger-toggle');
    const navList = document.querySelector('.nav-list');

    if (hamburgerToggle && navList) {
        hamburgerToggle.addEventListener('click', function () {
            hamburgerToggle.classList.toggle('active');
            navList.classList.toggle('active');
        });

        navList.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 600 || navList.classList.contains('active')) {
                    hamburgerToggle.classList.remove('active');
                    navList.classList.remove('active');
                }
            });
        });
    }

    // ===============================
    // HEADER SCROLL SHADOW
    // ===============================
    const mainNav = document.querySelector('.main-nav');
    const scrollThreshold = 50;

    if (mainNav) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > scrollThreshold) {
                mainNav.classList.add('scrolled');
            } else {
                mainNav.classList.remove('scrolled');
            }
        });

        if (window.scrollY > scrollThreshold) {
            mainNav.classList.add('scrolled');
        }
    }

    // ===============================
    // WHATSAPP LINKS
    // ===============================
    function updateWhatsAppLinks() {

        // Hora atual de Brasília
        const currentHourBrasilia = new Date().toLocaleString('en-US', {
            timeZone: 'America/Sao_Paulo',
            hour: '2-digit',
            hourCycle: 'h23'
        });
        const hour = parseInt(currentHourBrasilia);

        // Dia da semana de Brasília
        const dayOfWeek = new Date().toLocaleString('en-US', {
            timeZone: 'America/Sao_Paulo',
            weekday: 'short'
        });

        const numbers = {
            tamarineira: {
                shift1: '558196620788', // Georgia
                shift2: '5581983060227' // Amanda FC
            },
            plaza: {
                shift1: '558194190965', // Renata
                shift2: '558198765702'  // Adriana
            },
            riomar: {
                shift1: '558187560788', // Kika
                shift2: '558187127458'  // Marcela
            }
        };

        const whatsappLinks = document.querySelectorAll('#Contato .contato-info-card ul li a');

        if (whatsappLinks.length >= 4) {

            // ===============================
            // TAMARINEIRA (por horário)
            // ===============================
            const tamarineiraLink = whatsappLinks[1];
            const tamarineiraNumber =
                (hour >= 6 && hour < 15)
                    ? numbers.tamarineira.shift1
                    : numbers.tamarineira.shift2;

            tamarineiraLink.href =
                `https://wa.me/${tamarineiraNumber}?text=Ol%C3%A1%21%20Eu%20gostaria%20de%20falar%20com%20uma%20atendente%20da%20L%27ure%20Aromas%20na%20unidade%20de%20Tamarineira%20(Ferreira%20Costa).`;

            // ===============================
            // PLAZA (por horário)
            // ===============================
            const plazaLink = whatsappLinks[2];
            const plazaNumber =
                (hour >= 6 && hour < 15)
                    ? numbers.plaza.shift1
                    : numbers.plaza.shift2;

            plazaLink.href =
                `https://wa.me/${plazaNumber}?text=Ol%C3%A1%21%20Eu%20gostaria%20de%20falar%20com%20uma%20atendente%20da%20L%27ure%20Aromas%20na%20unidade%20do%20Plaza%20Shopping.`;

            // ===============================
            // RIOMAR (por dia da semana)
            // ===============================
            const riomarLink = whatsappLinks[3];
            let riomarNumber;

            // Kika: segunda, quarta, sexta
            if (dayOfWeek === 'Mon' || dayOfWeek === 'Wed' || dayOfWeek === 'Fri') {
                riomarNumber = numbers.riomar.shift1;
            }
            // Marcela: terça, quinta, sábado (domingo também)
            else {
                riomarNumber = numbers.riomar.shift2;
            }

            riomarLink.href =
                `https://wa.me/${riomarNumber}?text=Ol%C3%A1%21%20Eu%20gostaria%20de%20falar%20com%20uma%20atendente%20da%20L%27ure%20Aromas%20na%20unidade%20do%20Riomar%20Shopping.`;
        }
    }

    updateWhatsAppLinks();
    setInterval(updateWhatsAppLinks, 60 * 1000);

    // ===============================
    // FADE-IN SECTIONS
    // ===============================
    const sections = document.querySelectorAll('section');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

});
