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

// Project/research pages: card overview first, then one project at a time.
// The URL hash picks the project (e.g. projects.html#haptics); no hash shows the cards.
(() => {
    const layout = document.querySelector('.research-layout');
    if (!layout) return;

    const sections    = [...document.querySelectorAll('.accordion-section')];
    const sidebarBtns = [...document.querySelectorAll('.sidebar-btn')];

    // Build the card overview from the sidebar groups
    const gallery = document.createElement('div');
    gallery.className = 'proj-gallery';
    document.querySelectorAll('.research-sidebar .sidebar-nav').forEach(nav => {
        const prev = nav.previousElementSibling;
        if (prev && prev.classList.contains('sidebar-label')) {
            const label = document.createElement('p');
            label.className = 'proj-gallery-label';
            label.textContent = prev.textContent;
            gallery.appendChild(label);
        }
        const grid = document.createElement('div');
        grid.className = 'proj-gallery-grid';
        nav.querySelectorAll('.sidebar-btn').forEach(btn => {
            const sec = document.getElementById(btn.dataset.target);
            if (!sec) return;
            const firstImg = sec.querySelector('img');
            const thumb = btn.dataset.thumb || (firstImg && (firstImg.dataset.src || firstImg.getAttribute('src')));
            const badge = sec.querySelector('.accordion-badge');
            const title = sec.querySelector('.accordion-header h2');

            const card = document.createElement('a');
            card.className = 'proj-card';
            card.href = '#' + sec.id;
            if (thumb) {
                const img = document.createElement('img');
                img.src = thumb;
                img.alt = '';
                img.loading = 'lazy';
                card.appendChild(img);
            }
            const body = document.createElement('div');
            body.className = 'proj-card-body';
            if (badge) {
                const b = document.createElement('span');
                b.className = 'accordion-badge darpa-badge';
                b.textContent = badge.textContent;
                body.appendChild(b);
            }
            const h = document.createElement('h3');
            h.textContent = title ? title.textContent : btn.textContent.trim();
            body.appendChild(h);
            card.appendChild(body);
            grid.appendChild(card);
        });
        gallery.appendChild(grid);
    });
    // Research page: show the Technical Skills list on the overview as tags
    const skills = document.querySelector('.sidebar-skills');
    if (skills) {
        const label = document.createElement('p');
        label.className = 'proj-gallery-label';
        label.textContent = skills.querySelector('.sidebar-label').textContent;
        const tags = document.createElement('div');
        tags.className = 'proj-tools';
        skills.querySelectorAll('li').forEach(li => {
            const t = document.createElement('span');
            t.className = 'proj-tool-tag';
            t.textContent = li.textContent;
            tags.appendChild(t);
        });
        gallery.append(label, tags);
    }
    layout.parentNode.insertBefore(gallery, layout);

    // Row of image tiles above the open project, for switching between projects
    const strip = document.createElement('nav');
    strip.className = 'proj-strip';
    strip.setAttribute('aria-label', 'All projects');
    sidebarBtns.forEach(btn => {
        const sec = document.getElementById(btn.dataset.target);
        if (!sec) return;
        const tile = document.createElement('a');
        tile.className = 'proj-strip-tile';
        tile.href = '#' + sec.id;
        tile.dataset.target = sec.id;
        if (btn.dataset.thumb) {
            const img = document.createElement('img');
            img.src = btn.dataset.thumb;
            img.alt = '';
            img.loading = 'lazy';
            tile.appendChild(img);
        }
        const t = document.createElement('span');
        const st = btn.querySelector('.sidebar-title');
        t.textContent = st ? st.textContent : btn.textContent.trim();
        tile.appendChild(t);
        strip.appendChild(tile);
    });

    // "Back to all" link above the open project
    const back = document.createElement('a');
    back.href = '#';
    back.className = 'proj-back';
    back.innerHTML = '<i class="fas fa-arrow-left"></i> ' + (layout.dataset.allLabel || 'All projects');
    const content = layout.querySelector('.research-content');
    content.insertBefore(back, content.firstChild);
    content.insertBefore(strip, back.nextSibling);
    back.addEventListener('click', e => {
        e.preventDefault();
        history.pushState(null, '', location.pathname + location.search);
        show('');
    });

    function show(id) {
        const target = id && document.getElementById(id);
        const isProject = !!(target && target.classList.contains('accordion-section'));
        gallery.hidden = isProject;
        layout.hidden = !isProject;
        if (isProject) {
            sections.forEach(sec => {
                const on = sec === target;
                sec.hidden = !on;
                sec.classList.toggle('open', on);
                sec.querySelector('.accordion-header').setAttribute('aria-expanded', on);
                const body = sec.querySelector('.accordion-body');
                if (on) body.removeAttribute('hidden'); else body.setAttribute('hidden', '');
            });
            // Load this project's images and videos only when it is opened
            target.querySelectorAll('[data-src]').forEach(el => {
                el.src = el.dataset.src;
                el.removeAttribute('data-src');
            });
            sidebarBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.target === id));
            strip.querySelectorAll('.proj-strip-tile').forEach(tile => {
                const on = tile.dataset.target === id;
                tile.classList.toggle('active', on);
                if (on) tile.setAttribute('aria-current', 'page'); else tile.removeAttribute('aria-current');
            });
        }
        window.scrollTo(0, 0);
        // The browser's own jump to #id can land after this; reset once more
        requestAnimationFrame(() => window.scrollTo(0, 0));
    }

    sidebarBtns.forEach(btn => {
        btn.addEventListener('click', () => { location.hash = btn.dataset.target; });
    });
    window.addEventListener('hashchange', () => show(location.hash.slice(1)));
    document.body.classList.add('proj-gallery-ready');
    show(location.hash.slice(1));
    // Arriving on projects.html#id: the browser jumps to #id after load, so undo that jump
    window.addEventListener('load', () => { if (location.hash) window.scrollTo(0, 0); });
})();

// Thin bar at the top that fills as you scroll, showing there is more below
(() => {
    const bar = document.createElement('div');
    bar.className = 'scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    let queued = false;
    const update = () => {
        queued = false;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        bar.classList.toggle('no-scroll', max <= 4);
        bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ')';
    };
    const request = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    window.addEventListener('hashchange', request);
    window.addEventListener('load', request);
    new ResizeObserver(request).observe(document.body);
    update();
})();
