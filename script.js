/* ========================================
   CAPTURISM — JavaScript v3
   Polished interactions, smooth reveals
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

    const header = document.querySelector('.header');
    let lastScroll = 0;

    // ── Header scroll — shrink + subtle shadow ──
    window.addEventListener('scroll', () => {
        const y = window.pageYOffset;
        header.classList.toggle('scrolled', y > 50);
        lastScroll = y;
    }, { passive: true });

    // ── Mobile menu ──
    const toggle = document.querySelector('.menu-toggle');
    const mobileNav = document.querySelector('.mobile-nav');

    if (toggle && mobileNav) {
        toggle.addEventListener('click', () => {
            toggle.classList.toggle('active');
            mobileNav.classList.toggle('active');
            document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
        });

        mobileNav.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => {
                toggle.classList.remove('active');
                mobileNav.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // ── Smooth scroll for anchor links ──
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', function (e) {
            const id = this.getAttribute('href');
            if (id === '#') return;
            const target = document.querySelector(id);
            if (target) {
                e.preventDefault();
                const top = target.getBoundingClientRect().top + window.pageYOffset - (header.offsetHeight + 16);
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // ── Back to top ──
    const backToTop = document.querySelector('.back-to-top');
    if (backToTop) {
        window.addEventListener('scroll', () => {
            backToTop.classList.toggle('visible', window.pageYOffset > 600);
        }, { passive: true });

        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ── Drag-scroll for strips ──
    function enableDragScroll(el) {
        let isDown = false, startX, scrollLeft, didDrag = false;
        let velocity = 0, rafId = null;

        el.addEventListener('mousedown', e => {
            isDown = true;
            didDrag = false;
            velocity = 0;
            if (rafId) cancelAnimationFrame(rafId);
            el.style.scrollBehavior = 'auto';
            startX = e.pageX - el.offsetLeft;
            scrollLeft = el.scrollLeft;
        });

        el.addEventListener('mouseleave', () => { isDown = false; applyMomentum(el); });
        el.addEventListener('mouseup', () => {
            isDown = false;
            el.style.scrollBehavior = '';
            applyMomentum(el);
        });

        el.addEventListener('mousemove', e => {
            if (!isDown) return;
            e.preventDefault();
            didDrag = true;
            const x = e.pageX - el.offsetLeft;
            const walk = (x - startX) * 1.5;
            velocity = scrollLeft - walk - el.scrollLeft;
            el.scrollLeft = scrollLeft - walk;
        });

        // Momentum scrolling after release
        function applyMomentum(el) {
            if (Math.abs(velocity) < 0.5) return;
            rafId = requestAnimationFrame(() => {
                el.scrollLeft += velocity;
                velocity *= 0.92;
                if (Math.abs(velocity) > 0.5) applyMomentum(el);
            });
        }

        // Prevent click navigation when dragging
        el.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', e => {
                if (didDrag) e.preventDefault();
            });
        });
    }

    document.querySelectorAll('.strip-track, .gallery-strip-track').forEach(enableDragScroll);

    // ── Scroll reveal ──
    const revealEls = document.querySelectorAll([
        '.about-top', '.about-concept', '.about-divider', '.about-tagline',
        '.cafe-visual', '.cafe-content',
        '.hiw-header', '.hiw-step',
        '.studio .label', '.studio h2', '.studio-hero-img', '.feature-card',
        '.studio-detail-item',
        '.gallery-header', '.gallery-strip',
        '.booking-info', '.booking-form-wrap',
        '.footer-hero'
    ].join(', '));

    revealEls.forEach(el => el.classList.add('reveal'));

    const revealObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const parent = entry.target.parentElement;
                if (parent) {
                    const siblings = Array.from(parent.children).filter(c => c.classList.contains('reveal'));
                    const i = siblings.indexOf(entry.target);
                    entry.target.style.transitionDelay = `${i * 0.08}s`;
                }
                entry.target.classList.add('visible');
                revealObs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.06, rootMargin: '0px 0px -50px 0px' });

    revealEls.forEach(el => revealObs.observe(el));

    // ── Gallery/Strip: dim siblings on hover ──
    function setupDimOnHover(selector) {
        const items = document.querySelectorAll(selector);
        items.forEach(item => {
            item.addEventListener('mouseenter', () => {
                items.forEach(o => {
                    if (o !== item) {
                        o.style.opacity = '0.4';
                        o.style.filter = 'saturate(0.6)';
                        o.style.transition = 'opacity 0.5s ease, filter 0.5s ease';
                    }
                });
            });
            item.addEventListener('mouseleave', () => {
                items.forEach(o => {
                    o.style.opacity = '1';
                    o.style.filter = '';
                });
            });
        });
    }

    setupDimOnHover('.gallery-strip-item');
    setupDimOnHover('.strip-item');

    // ── Menu item hover ──
    document.querySelectorAll('.menu-item').forEach(item => {
        item.addEventListener('mouseenter', () => {
            const name = item.querySelector('.menu-name');
            const price = item.querySelector('.menu-price');
            if (name) name.style.color = '#1A1A1A';
            if (price) price.style.color = '#1A1A1A';
        });
        item.addEventListener('mouseleave', () => {
            const name = item.querySelector('.menu-name');
            const price = item.querySelector('.menu-price');
            if (name) name.style.color = '';
            if (price) price.style.color = '';
        });
    });

    // ── Form field focus ──
    document.querySelectorAll('.form-field input, .form-field textarea, .form-field select').forEach(input => {
        input.addEventListener('focus', () => {
            const label = input.parentElement.querySelector('label');
            if (label) label.style.color = '#333';
            input.parentElement.style.transform = 'translateY(-1px)';
            input.parentElement.style.transition = 'transform 0.3s ease';
        });
        input.addEventListener('blur', () => {
            const label = input.parentElement.querySelector('label');
            if (label) label.style.color = '';
            input.parentElement.style.transform = '';
        });
    });

    // ── Image fade-in on load ──
    document.querySelectorAll('img[src]').forEach(img => {
        if (!img.complete) {
            img.style.opacity = '0';
            img.style.transition = 'opacity 0.6s ease';
            img.addEventListener('load', () => { img.style.opacity = '1'; });
        }
    });

    // ── Hide strip hint after first scroll / drag ──
    const stripHint = document.querySelector('.strip-hint');
    const stripTrack = document.querySelector('.strip-track');
    if (stripHint && stripTrack) {
        let hintHidden = false;
        stripTrack.addEventListener('scroll', () => {
            if (!hintHidden && stripTrack.scrollLeft > 15) {
                hintHidden = true;
                stripHint.style.opacity = '0';
                stripHint.style.transform = 'translateY(8px)';
                stripHint.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            }
        }, { passive: true });
    }

    // ── Pricing card selection ──
    document.querySelectorAll('.price-card').forEach(card => {
        card.addEventListener('click', () => {
            // Remove active state from siblings
            document.querySelectorAll('.price-card').forEach(c => c.classList.remove('popular'));
            card.classList.add('popular');

            // Update the select dropdown to match
            const dur = card.querySelector('.price-dur');
            if (dur) {
                const select = document.querySelector('.booking-form select');
                if (select) {
                    const options = Array.from(select.options);
                    const match = options.find(o => o.text.toLowerCase().includes(dur.textContent.toLowerCase()));
                    if (match) select.value = match.value;
                }
            }
        });
    });

    // ── Subtle parallax on hero ──
    const heroH1 = document.querySelector('.hero h1');
    if (heroH1 && window.matchMedia('(min-width: 768px)').matches) {
        window.addEventListener('scroll', () => {
            const y = window.pageYOffset;
            if (y < 800) {
                heroH1.style.transform = `translateY(${y * 0.08}px)`;
                heroH1.style.opacity = Math.max(0, 1 - y / 600);
            }
        }, { passive: true });
    }

});
