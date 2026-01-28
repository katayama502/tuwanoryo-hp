lucide.createIcons();

document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        threshold: 0,
        rootMargin: "0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
        const elements = section.querySelectorAll('h2, p, .grid > div, img');
        elements.forEach((el, index) => {
            el.style.opacity = "0";
            el.style.transform = "translateY(20px)";
            el.style.transition = `all 0.8s ease-out ${index * 0.1}s`;
            observer.observe(el);
        });
    });

    // Mobile Menu Logic
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    let isMenuOpen = false;

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            isMenuOpen = !isMenuOpen;
            toggleMenu();
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                isMenuOpen = false;
                toggleMenu();
            });
        });

        function toggleMenu() {
            const lines = menuBtn.querySelectorAll('span');

            if (isMenuOpen) {
                // Open Menu
                mobileMenu.classList.remove('opacity-0', 'pointer-events-none');
                mobileMenu.classList.add('opacity-100', 'pointer-events-auto');

                // Animate Button (Simple Cross)
                lines[0].classList.add('rotate-45', 'top-1/2', 'left-1/2');
                lines[0].classList.remove('-translate-y-2');

                lines[1].classList.add('opacity-0');

                lines[2].classList.add('-rotate-45', 'top-1/2', 'left-1/2');
                lines[2].classList.remove('translate-y-2');
            } else {
                // Close Menu
                mobileMenu.classList.add('opacity-0', 'pointer-events-none');
                mobileMenu.classList.remove('opacity-100', 'pointer-events-auto');

                // Reset Button
                lines[0].classList.remove('rotate-45', 'top-1/2', 'left-1/2');
                lines[0].classList.add('-translate-y-2');

                lines[1].classList.remove('opacity-0');

                lines[2].classList.remove('-rotate-45', 'top-1/2', 'left-1/2');
                lines[2].classList.add('translate-y-2');
            }
        }
    }
});
