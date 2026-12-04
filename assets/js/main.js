const navbar    = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

// News "see more" toggle
const newsMoreBtn = document.getElementById('newsMoreBtn');
const newsExtra   = document.getElementById('newsExtra');
if (newsMoreBtn && newsExtra) {
    newsMoreBtn.addEventListener('click', () => {
        const isOpen = !newsExtra.hidden;
        if (isOpen) {
            // Collapse
            newsExtra.hidden = true;
            newsMoreBtn.classList.remove('open');
            newsMoreBtn.innerHTML = 'See all news &nbsp;<i class="fas fa-chevron-down"></i>';
        } else {
            // Expand then scroll
            newsExtra.hidden = false;
            newsMoreBtn.classList.add('open');
            newsMoreBtn.innerHTML = 'Show less &nbsp;<i class="fas fa-chevron-down"></i>';
            setTimeout(() => {
                newsExtra.firstElementChild.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 50);
        }
    });
}

// Navbar shadow on scroll + active link highlighting
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);

    const sections = document.querySelectorAll('section[id]');
    let current = '';

    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 100) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
}, { passive: true });

// Mobile nav toggle
navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});

// Close mobile nav on link click
navLinks.addEventListener('click', e => {
    if (e.target.tagName === 'A') {
        navLinks.classList.remove('open');
    }
});

// Expandable images: any <figure class="zoomable"> gets an expand button
(() => {
    const figures = document.querySelectorAll('figure.zoomable');
    if (!figures.length) return;

    const box = document.createElement('div');
    box.className = 'lightbox';
    box.hidden = true;
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.innerHTML = '<button class="lightbox-close" aria-label="Close">&times;</button><img alt=""><p></p>';
    document.body.appendChild(box);
    const boxImg = box.querySelector('img');
    const boxCap = box.querySelector('p');
    let lastFocus = null;

    const open = fig => {
        const img = fig.querySelector('img');
        const cap = fig.querySelector('figcaption');
        boxImg.src = img.currentSrc || img.src;
        boxImg.alt = img.alt;
        boxCap.textContent = cap ? cap.textContent : '';
        lastFocus = document.activeElement;
        box.hidden = false;
        box.querySelector('.lightbox-close').focus();
    };
    const close = () => {
        box.hidden = true;
        boxImg.src = '';
        if (lastFocus) lastFocus.focus();
    };

    figures.forEach(fig => {
        const btn = document.createElement('button');
        btn.className = 'zoom-btn';
        btn.type = 'button';
        btn.setAttribute('aria-label', 'Expand image');
        btn.innerHTML = '<i class="fas fa-expand"></i>';
        btn.addEventListener('click', () => open(fig));
        fig.querySelector('img').addEventListener('click', () => open(fig));
        fig.appendChild(btn);
    });

    box.addEventListener('click', close);
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && !box.hidden) close();
    });
})();
