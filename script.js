/**
 * Perimeter Official Website
 * Interactive screen previews, Tower Classes switcher, trailer embed,
 * filterable screenshot gallery, and lightbox modal.
 */

document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------------------
    // 1. Navbar Scroll State, Mobile Drawer & Active Scroll-Spy
    // -------------------------------------------------------------------------
    const navbar = document.getElementById('navbar');
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');
    const navItems = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    const updateNavbarAndSpy = () => {
        if (navbar) {
            navbar.classList.toggle('scrolled', window.scrollY > 36);
        }
        const scrollY = window.pageYOffset;
        sections.forEach((section) => {
            const top = section.offsetTop - 130;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            const link = document.querySelector(`.nav-link[href="#${id}"]`);
            if (!link) return;
            link.classList.toggle('active', scrollY >= top && scrollY < top + height);
        });
    };

    window.addEventListener('scroll', updateNavbarAndSpy, { passive: true });
    updateNavbarAndSpy();

    if (mobileToggle && navLinks) {
        const closeDrawer = () => {
            mobileToggle.classList.remove('active');
            navLinks.classList.remove('active');
            mobileToggle.setAttribute('aria-expanded', 'false');
        };

        mobileToggle.addEventListener('click', () => {
            const isOpen = mobileToggle.classList.toggle('active');
            navLinks.classList.toggle('active', isOpen);
            mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });

        navItems.forEach((link) => link.addEventListener('click', closeDrawer));
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navLinks.classList.contains('active')) closeDrawer();
        });
    }

    // -------------------------------------------------------------------------
    // 2. Hero Phone Preview Switcher
    // -------------------------------------------------------------------------
    const heroTabs = document.querySelectorAll('.hero-tab-btn');
    const heroImg = document.getElementById('heroPhoneImg');

    if (heroTabs.length && heroImg) {
        window.addEventListener('load', () => {
            heroTabs.forEach((btn) => { const pre = new Image(); pre.src = btn.dataset.screen; });
        });
        heroTabs.forEach((btn) => {
            btn.addEventListener('click', () => {
                if (btn.classList.contains('active')) return;
                heroTabs.forEach((b) => {
                    b.classList.remove('active');
                    b.setAttribute('aria-pressed', 'false');
                });
                btn.classList.add('active');
                btn.setAttribute('aria-pressed', 'true');

                const nextSrc = btn.dataset.screen;
                const nextAlt = btn.dataset.alt || 'Perimeter Screenshot';
                const nextAccent = btn.dataset.accent || '#b48cff';

                document.documentElement.style.setProperty('--hero-accent', nextAccent);
                heroImg.classList.add('is-swapping');

                window.setTimeout(() => {
                    heroImg.src = nextSrc;
                    heroImg.alt = nextAlt;
                    heroImg.classList.remove('is-swapping');
                }, 120);
            });
        });
    }

    // -------------------------------------------------------------------------
    // 3. Tower Classes Switcher
    // -------------------------------------------------------------------------
    const CLASSES_DATA = {
        gatling: {
            title: "Gatling Gun",
            role: "Sustained Ballistic DPS",
            accent: '#ffa62b',
            icon: 'assets/ico_class_gatling.png',
            treeImg: 'assets/ss_tree_gatling.webp',
            desc: "A rapid-fire bullet hose whose barrels spin up the longer it fires, shredding swarms and armor alike.",
            perks: [
                { title: "Spin-Up & Burning Rounds", copy: "Fire rate climbs during continuous fire. Max Spin pushes the bonus to +60% Attack Speed, and Burning Rounds sets enemies alight at full spin." },
                { title: "Micro Rounds & Death Shards", copy: "Every 10th shot fires 6 homing micro-rounds, and Death Shards bursts each kill into 4 shrapnel shards that seek the next target." },
                { title: "Stacking Damage & Giant Slayer", copy: "Each hit makes the target take 2% more damage, up to +20%, while Giant Slayer deals +60% to Tanks and Elites." }
            ]
        },
        laser: {
            title: "Laser Beam",
            role: "Escalating Thermal Melt",
            accent: '#3fd8ff',
            icon: 'assets/ico_class_laser.png',
            treeImg: 'assets/ss_tree_laser.webp',
            desc: "An unbroken hitscan beam that grows stronger the longer it holds one target, melting bosses and tough frontliners.",
            perks: [
                { title: "Focus Ramp up to +200%", copy: "Holding a target builds +4% damage per second, up to +200%. Deep Focus doubles the ramp speed and raises the cap to +300%." },
                { title: "Triple Beam & Orbit Prisms", copy: "Split the beam across three targets with Triple Beam, or deploy three Orbit Prisms that refract it onto nearby enemies." },
                { title: "Freezing Arc & EMP Pulse", copy: "Beam ticks can arc lightning that freezes up to 3 nearby enemies, and EMP Pulse slows whole groups around a kill." }
            ]
        },
        missile: {
            title: "Missile Launcher",
            role: "Heavy Area Denial",
            accent: '#ff6b6b',
            icon: 'assets/ico_class_missile.png',
            treeImg: 'assets/ss_tree_missile.webp',
            desc: "Self-guided missiles curve onto their targets and detonate in splash blasts, clearing dense packs and swarm waves.",
            perks: [
                { title: "Homing Missiles & Splash Blasts", copy: "Missiles steer toward enemies, find a new target if theirs dies, and explode in a 48px blast on impact." },
                { title: "Bomblets, Split Missile & Double Shot", copy: "Scatter 3 homing bomblets on every impact, split every 4th missile in two, or fire two-missile salvos." },
                { title: "Vacuum Blast & Napalm", copy: "Vacuum Blast widens explosions and pulls survivors inward, while the Napalm Mod leaves burning pools behind." }
            ]
        },
        sniper: {
            title: "Sniper",
            role: "Extreme Precision Execution",
            accent: '#b48cff',
            icon: 'assets/ico_class_sniper.png',
            treeImg: 'assets/ss_tree_sniper.webp',
            desc: "Slow, heavy sabot rounds with long range and a red targeting laser, built to punch through lines and delete Bosses and Elites.",
            perks: [
                { title: "1.4x Boss & Elite Damage", copy: "Every shot hits Bosses and Elites 1.4x harder, and Dead-Eye crits on wounded targets below 25% HP deal 2.5x damage." },
                { title: "Piercing Sabot Rounds", copy: "Shots start with a 70% Pierce Chance. Pierce Shot adds a guaranteed pierce and Ion Trail leaves a damaging line behind." },
                { title: "Spotter Mark & Fourth Crit", copy: "Spotter Mark makes the highest-HP enemy in range take +25% damage, and Fourth Crit makes every 4th shot a guaranteed crit." }
            ]
        }
    };

    const classTabs = document.querySelectorAll('.class-tab-btn');
    const classIconImg = document.getElementById('classIconImg');
    const classTitle = document.getElementById('classTitle');
    const classRole = document.getElementById('classRole');
    const classDesc = document.getElementById('classDesc');
    const classPerksList = document.getElementById('classPerksList');
    const classPreviewImg = document.getElementById('classPreviewImg');

    let activeClassKey = 'gatling';

    const renderClassView = () => {
        const cls = CLASSES_DATA[activeClassKey];
        if (!cls) return;

        document.documentElement.style.setProperty('--class-accent', cls.accent);

        if (classIconImg) {
            classIconImg.src = cls.icon;
            classIconImg.alt = `${cls.title} Icon`;
        }
        if (classTitle) classTitle.textContent = cls.title;
        if (classRole) classRole.textContent = cls.role;
        if (classDesc) classDesc.textContent = cls.desc;

        if (classPerksList) {
            classPerksList.innerHTML = cls.perks.map((p) => `
                <li class="class-perk-item">
                    <span class="perk-diamond"></span>
                    <div>
                        <span class="class-perk-title">${p.title}</span>
                        <span class="class-perk-copy">${p.copy}</span>
                    </div>
                </li>
            `).join('');
        }

        if (classPreviewImg) {
            classPreviewImg.src = cls.treeImg;
            classPreviewImg.alt = `${cls.title} Mastery Tree`;
        }
    };

    classTabs.forEach((btn) => {
        btn.addEventListener('click', () => {
            classTabs.forEach((b) => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
                b.tabIndex = -1;
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            btn.tabIndex = 0;
            activeClassKey = btn.dataset.class || 'gatling';
            renderClassView();
        });
    });

    classTabs.forEach((btn, idx) => {
        btn.tabIndex = btn.classList.contains('active') ? 0 : -1;
        btn.addEventListener('keydown', (e) => {
            if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
            e.preventDefault();
            const step = e.key === 'ArrowRight' ? 1 : -1;
            const next = classTabs[(idx + step + classTabs.length) % classTabs.length];
            next.focus();
            next.click();
        });
    });

    // -------------------------------------------------------------------------
    // 4. Official Trailer Lite-Embed (Error 153 Safe)
    // -------------------------------------------------------------------------
    const videoPoster = document.getElementById('videoPoster');
    const videoEmbedContainer = document.getElementById('videoEmbedContainer');

    if (videoPoster && videoEmbedContainer) {
        videoPoster.addEventListener('click', () => {
            const isLocalFile = window.location.protocol === 'file:';
            const iframe = document.createElement('iframe');
            iframe.src = 'https://www.youtube.com/embed/S7LjdiKcKpY?autoplay=1&rel=0';
            iframe.title = 'Perimeter - Official Gameplay Trailer';
            iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
            iframe.referrerPolicy = 'strict-origin-when-cross-origin';
            iframe.allowFullscreen = true;

            videoEmbedContainer.innerHTML = '';
            videoEmbedContainer.appendChild(iframe);
            videoPoster.style.display = 'none';

            if (isLocalFile) {
                window.open('https://www.youtube.com/watch?v=S7LjdiKcKpY', '_blank', 'noopener');
            }
        });
    }

    // -------------------------------------------------------------------------
    // 5. Filterable Screenshot Gallery + Thumbnails + Lightbox Modal
    // -------------------------------------------------------------------------
    const track = document.getElementById('carouselTrack');
    const viewport = document.getElementById('carouselViewport');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dotsContainer = document.getElementById('carouselDots');
    const thumbsContainer = document.getElementById('galleryThumbs');
    const countBadge = document.getElementById('galleryCountBadge');
    const filterBtns = document.querySelectorAll('.gallery-filter-btn');

    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxBackdrop = document.getElementById('lightboxBackdrop');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxCounter = document.getElementById('lightboxCounter');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');

    if (track && prevBtn && nextBtn) {
        const allSlides = Array.from(track.querySelectorAll('.carousel-slide'));
        let visibleSlides = [...allSlides];
        let currentIndex = 0;
        let autoPlayTimer = null;

        if (thumbsContainer) {
            thumbsContainer.innerHTML = '';
            allSlides.forEach((slide, idx) => {
                const img = slide.querySelector('img');
                const thumbBtn = document.createElement('button');
                thumbBtn.type = 'button';
                thumbBtn.className = 'gallery-thumb-btn';
                thumbBtn.setAttribute('aria-label', img ? img.alt : `Screenshot ${idx + 1}`);
                const thumbImg = document.createElement('img');
                const full = img ? img.getAttribute('src') : '';
                thumbImg.src = full.replace(/^assets\/(ss_[a-z_]+)\.webp$/, 'assets/thumbs/$1.webp');
                thumbImg.alt = '';
                thumbImg.loading = 'lazy';
                thumbBtn.appendChild(thumbImg);
                thumbsContainer.appendChild(thumbBtn);
            });
        }

        const thumbBtns = thumbsContainer ? Array.from(thumbsContainer.querySelectorAll('.gallery-thumb-btn')) : [];

        const getSlideCaption = (slide) => {
            const cap = slide.querySelector('.slide-caption');
            return cap ? cap.textContent.trim() : '';
        };

        // The lightbox serves two sets: the gallery carousel, or the feature-card screenshots.
        const featureCards = Array.from(document.querySelectorAll('.feature-card'));
        let lightboxSet = 'gallery';
        let featureIndex = 0;

        const syncLightbox = () => {
            if (!lightboxModal || !lightboxModal.classList.contains('open')) return;
            if (lightboxSet === 'features') {
                const card = featureCards[featureIndex];
                const fImg = card && card.querySelector('.feature-visual img');
                if (!fImg) return;
                if (lightboxImg) { lightboxImg.src = fImg.src; lightboxImg.alt = fImg.alt; }
                const title = card.querySelector('h3');
                if (lightboxCaption) lightboxCaption.textContent = title ? title.textContent.trim() : '';
                if (lightboxCounter) lightboxCounter.textContent = `${featureIndex + 1} / ${featureCards.length}`;
                return;
            }
            const activeSlide = visibleSlides[currentIndex];
            if (!activeSlide) return;
            const img = activeSlide.querySelector('img');
            if (lightboxImg && img) {
                lightboxImg.src = img.src;
                lightboxImg.alt = img.alt;
            }
            if (lightboxCaption) lightboxCaption.textContent = getSlideCaption(activeSlide);
            if (lightboxCounter) lightboxCounter.textContent = `${currentIndex + 1} / ${visibleSlides.length}`;
        };

        const rebuildDots = () => {
            if (!dotsContainer) return;
            dotsContainer.innerHTML = '';
            visibleSlides.forEach((_, idx) => {
                const dot = document.createElement('button');
                dot.type = 'button';
                dot.className = 'carousel-dot' + (idx === currentIndex ? ' active' : '');
                dot.setAttribute('aria-label', `Go to screenshot ${idx + 1}`);
                dot.addEventListener('click', () => {
                    goToSlide(idx);
                    resetAutoPlay();
                });
                dotsContainer.appendChild(dot);
            });
        };

        const updateCarouselUI = () => {
            if (!visibleSlides.length) return;
            track.style.transform = `translateX(-${currentIndex * 100}%)`;

            if (countBadge) countBadge.textContent = `${currentIndex + 1} / ${visibleSlides.length}`;

            if (dotsContainer) {
                dotsContainer.querySelectorAll('.carousel-dot').forEach((dot, idx) => {
                    dot.classList.toggle('active', idx === currentIndex);
                });
            }

            const activeSlide = visibleSlides[currentIndex];
            allSlides.forEach((slide) => {
                const isActive = slide === activeSlide;
                slide.setAttribute('aria-hidden', isActive ? 'false' : 'true');
                const img = slide.querySelector('.carousel-img');
                if (img) img.tabIndex = isActive ? 0 : -1;
            });
            thumbBtns.forEach((btn, idx) => {
                const slide = allSlides[idx];
                const isVisible = visibleSlides.includes(slide);
                btn.hidden = !isVisible;
                btn.classList.toggle('active', slide === activeSlide);
            });

            syncLightbox();
        };

        const goToSlide = (idx) => {
            if (!visibleSlides.length) return;
            currentIndex = (idx + visibleSlides.length) % visibleSlides.length;
            updateCarouselUI();
        };

        const nextSlide = () => goToSlide(currentIndex + 1);
        const prevSlide = () => goToSlide(currentIndex - 1);

        const applyFilter = (filterKey) => {
            visibleSlides = [];
            allSlides.forEach((slide) => {
                const match = filterKey === 'all' || slide.dataset.cat === filterKey;
                slide.hidden = !match;
                if (match) visibleSlides.push(slide);
            });
            currentIndex = 0;
            rebuildDots();
            updateCarouselUI();
            resetAutoPlay();
        };

        filterBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                filterBtns.forEach((b) => {
                    b.classList.remove('active');
                    b.setAttribute('aria-pressed', 'false');
                });
                btn.classList.add('active');
                btn.setAttribute('aria-pressed', 'true');
                applyFilter(btn.dataset.filter || 'all');
            });
        });

        thumbBtns.forEach((btn, idx) => {
            btn.addEventListener('click', () => {
                const visibleIdx = visibleSlides.indexOf(allSlides[idx]);
                if (visibleIdx !== -1) {
                    goToSlide(visibleIdx);
                    resetAutoPlay();
                }
            });
        });

        prevBtn.addEventListener('click', () => { prevSlide(); resetAutoPlay(); });
        nextBtn.addEventListener('click', () => { nextSlide(); resetAutoPlay(); });

        if (viewport) {
            viewport.addEventListener('keydown', (e) => {
                if (e.key === 'ArrowLeft') { prevSlide(); resetAutoPlay(); }
                if (e.key === 'ArrowRight') { nextSlide(); resetAutoPlay(); }
            });
        }

        let touchStartX = 0;
        track.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
        track.addEventListener('touchend', (e) => {
            const delta = e.changedTouches[0].screenX - touchStartX;
            if (delta < -42) { nextSlide(); resetAutoPlay(); }
            else if (delta > 42) { prevSlide(); resetAutoPlay(); }
        }, { passive: true });

        let lightboxReturnFocus = null;
        const openLightbox = (set) => {
            if (!lightboxModal) return;
            lightboxSet = (set === 'features') ? 'features' : 'gallery';
            lightboxReturnFocus = document.activeElement;
            lightboxModal.classList.add('open');
            lightboxModal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            stopAutoPlay();
            syncLightbox();
            if (lightboxClose) lightboxClose.focus();
        };

        const closeLightbox = () => {
            if (!lightboxModal) return;
            lightboxModal.classList.remove('open');
            lightboxModal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
            if (lightboxSet === 'gallery') startAutoPlay();
            if (lightboxReturnFocus && lightboxReturnFocus.focus) lightboxReturnFocus.focus();
        };

        allSlides.forEach((slide) => {
            const img = slide.querySelector('.carousel-img');
            if (!img) return;
            img.setAttribute('role', 'button');
            img.addEventListener('click', () => openLightbox());
            img.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(); }
            });
        });

        featureCards.forEach((card, i) => {
            const visual = card.querySelector('.feature-visual');
            const img = visual && visual.querySelector('img');
            if (!img) return;
            visual.setAttribute('role', 'button');
            visual.setAttribute('tabindex', '0');
            visual.setAttribute('aria-label', `Expand screenshot: ${img.alt}`);
            const open = () => { featureIndex = i; openLightbox('features'); };
            visual.addEventListener('click', open);
            visual.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
            });
        });

        const lightboxStep = (dir) => {
            if (lightboxSet === 'features') {
                featureIndex = (featureIndex + dir + featureCards.length) % featureCards.length;
                syncLightbox();
            } else if (dir < 0) prevSlide(); else nextSlide();
        };

        if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
        if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
        if (lightboxPrev) lightboxPrev.addEventListener('click', () => lightboxStep(-1));
        if (lightboxNext) lightboxNext.addEventListener('click', () => lightboxStep(1));

        document.addEventListener('keydown', (e) => {
            if (!lightboxModal || !lightboxModal.classList.contains('open')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'Tab') {
                const focusables = [lightboxClose, lightboxPrev, lightboxNext].filter(Boolean);
                const first = focusables[0];
                const last = focusables[focusables.length - 1];
                if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
                else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
            }
            if (e.key === 'ArrowLeft') lightboxStep(-1);
            if (e.key === 'ArrowRight') lightboxStep(1);
        });

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const startAutoPlay = () => {
            stopAutoPlay();
            if (reduceMotion || document.hidden) return;
            if (viewport && viewport.contains(document.activeElement)) return;
            autoPlayTimer = window.setInterval(nextSlide, 5500);
        };
        const stopAutoPlay = () => {
            if (autoPlayTimer) {
                window.clearInterval(autoPlayTimer);
                autoPlayTimer = null;
            }
        };
        const resetAutoPlay = () => {
            stopAutoPlay();
            startAutoPlay();
        };

        if (viewport) {
            viewport.addEventListener('mouseenter', stopAutoPlay);
            viewport.addEventListener('mouseleave', startAutoPlay);
            viewport.addEventListener('focusin', stopAutoPlay);
            viewport.addEventListener('focusout', (e) => {
                if (!viewport.contains(e.relatedTarget)) startAutoPlay();
            });
        }

        document.addEventListener('visibilitychange', () => {
            if (document.hidden) stopAutoPlay();
            else if (!lightboxModal || !lightboxModal.classList.contains('open')) startAutoPlay();
        });

        rebuildDots();
        updateCarouselUI();
        startAutoPlay();
    }

    // -------------------------------------------------------------------------
    // 6. Scroll Reveal
    // -------------------------------------------------------------------------
    const revealItems = document.querySelectorAll('.reveal-item');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        revealItems.forEach((el) => el.classList.add('in-view'));
    } else {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

        revealItems.forEach((el) => observer.observe(el));
    }
});
