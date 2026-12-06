// script.js - Future Bar (Red & Dark) with Motion One & Anime.js

let scene, camera, renderer, cylinder, particles, rings = [];

function init() {
    const canvas = document.getElementById('bg-canvas');
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0304, 0.06);

    camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 6;

    // Red ambient lighting
    const ambient = new THREE.AmbientLight(0x7a0a10, 0.6);
    scene.add(ambient);

    const point1 = new THREE.PointLight(0xff2d3f, 2.5, 40);
    point1.position.set(4, 3, 5);
    scene.add(point1);

    const point2 = new THREE.PointLight(0xffb347, 1.8, 40);
    point2.position.set(-4, -2, 3);
    scene.add(point2);

    // Main "cocktail glass" cylinder
    const geometry = new THREE.CylinderGeometry(0.9, 0.55, 2.2, 64);
    const material = new THREE.MeshStandardMaterial({
        color: 0xff2d3f,
        emissive: 0x7a0a10,
        metalness: 0.7,
        roughness: 0.2,
        transparent: true,
        opacity: 0.75
    });
    cylinder = new THREE.Mesh(geometry, material);
    scene.add(cylinder);

    // Wireframe overlay
    const wireGeo = new THREE.CylinderGeometry(0.92, 0.57, 2.22, 24, 6);
    const wireMat = new THREE.MeshBasicMaterial({
        color: 0xff4d5e,
        wireframe: true,
        transparent: true,
        opacity: 0.4
    });
    const wire = new THREE.Mesh(wireGeo, wireMat);
    cylinder.add(wire);

    // Floating neon rings
    for (let i = 0; i < 3; i++) {
        const ringGeo = new THREE.TorusGeometry(1.6 + i * 0.5, 0.02, 8, 100);
        const ringMat = new THREE.MeshBasicMaterial({
            color: i % 2 === 0 ? 0xff2d3f : 0xffb347,
            transparent: true,
            opacity: 0.6
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = Math.PI / 2 + i * 0.3;
        ring.rotation.y = i * 0.5;
        ring.userData.speed = 0.002 + i * 0.001;
        scene.add(ring);
        rings.push(ring);
    }

    // Particle field
    const particleGeo = new THREE.BufferGeometry();
    const count = 400;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const redColor = new THREE.Color(0xff2d3f);
    const goldColor = new THREE.Color(0xffb347);

    for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 25;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 25;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 15;
        const c = Math.random() > 0.5 ? redColor : goldColor;
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
        size: 0.05,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });
    particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    window.addEventListener('resize', onWindowResize, false);
    animate();

    // ===== Motion One entrance animations =====
    if (typeof motion !== 'undefined') {
        motion('.navbar', { opacity: [0, 1], translateY: [-40, 0] }, { duration: 0.8, easing: 'ease-out' });
        motion('.hero-badge', { opacity: [0, 1], translateY: [-20, 0] }, { duration: 0.7, delay: 0.1, easing: 'ease-out' });
        motion('.hero h1', { opacity: [0, 1], translateY: [-30, 0] }, { duration: 0.9, delay: 0.25, easing: 'ease-out' });
        motion('.tagline', { opacity: [0, 1], translateY: [-20, 0] }, { duration: 0.8, delay: 0.45, easing: 'ease-out' });
        motion('.cta-button', { opacity: [0, 1], scale: [0.85, 1] }, { duration: 0.6, delay: 0.65, easing: 'ease-out' });

        // Scroll reveal
        const revealTargets = document.querySelectorAll('.section, .card, .skill-tag, .contact-item, .timeline-item');
        revealTargets.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
        });

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    motion(entry.target, {
                        opacity: [0, 1],
                        translateY: [30, 0]
                    }, { duration: 0.7, easing: 'ease-out' });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        revealTargets.forEach(el => observer.observe(el));
    }

    // ===== Typing effect =====
    const typingEl = document.getElementById('typing');
    const phrases = [
        'Web Developer',
        'UI/UX Enthusiast',
        '3D-Curious',
        'Neon Craftsman'
    ];
    let phraseIdx = 0, charIdx = 0, deleting = false;

    function typeLoop() {
        const current = phrases[phraseIdx];
        if (!deleting) {
            typingEl.textContent = current.slice(0, charIdx + 1);
            charIdx++;
            if (charIdx === current.length) {
                deleting = true;
                setTimeout(typeLoop, 1800);
                return;
            }
            setTimeout(typeLoop, 80);
        } else {
            typingEl.textContent = current.slice(0, charIdx - 1);
            charIdx--;
            if (charIdx === 0) {
                deleting = false;
                phraseIdx = (phraseIdx + 1) % phrases.length;
                setTimeout(typeLoop, 400);
                return;
            }
            setTimeout(typeLoop, 40);
        }
    }
    if (typingEl) typeLoop();

    // ===== Custom cursor with Anime.js =====
    const cursor = document.getElementById('custom-cursor');
    const cursorRing = cursor ? cursor.querySelector('.cursor-ring') : null;

    if (cursor && cursorRing) {
        document.addEventListener('mousemove', e => {
            if (typeof anime !== 'undefined') {
                anime({
                    targets: cursor,
                    left: e.clientX + 'px',
                    top: e.clientY + 'px',
                    duration: 200,
                    easing: 'easeOutQuad'
                });
            } else {
                cursor.style.left = e.clientX + 'px';
                cursor.style.top = e.clientY + 'px';
            }
        });

        document.querySelectorAll('a, button, .card, .skill-tag').forEach(el => {
            el.addEventListener('mouseenter', () => {
                if (typeof anime !== 'undefined') {
                    anime({
                        targets: cursorRing,
                        width: 60,
                        height: 60,
                        borderColor: '#ffb347',
                        duration: 300,
                        easing: 'easeOutQuad'
                    });
                }
            });
            el.addEventListener('mouseleave', () => {
                if (typeof anime !== 'undefined') {
                    anime({
                        targets: cursorRing,
                        width: 36,
                        height: 36,
                        borderColor: '#ff4d5e',
                        duration: 300,
                        easing: 'easeOutQuad'
                    });
                }
            });
        });

        document.addEventListener('click', () => {
            if (typeof anime !== 'undefined') {
                anime({
                    targets: cursorRing,
                    scale: [1, 1.6, 1],
                    opacity: [1, 0.3, 1],
                    duration: 400,
                    easing: 'easeOutQuad'
                });
            }
        });
    }

    // ===== Anime.js stagger for section elements =====
    if (typeof anime !== 'undefined') {
        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    anime({
                        targets: entry.target.querySelectorAll('.skill-tag, .card, .contact-item, .timeline-item'),
                        translateY: [20, 0],
                        opacity: [0, 1],
                        delay: anime.stagger(70),
                        duration: 600,
                        easing: 'easeOutQuad'
                    });
                    sectionObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.section').forEach(s => sectionObserver.observe(s));
    }
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

function animate() {
    requestAnimationFrame(animate);
    const t = Date.now() * 0.001;

    cylinder.rotation.y += 0.005;
    cylinder.rotation.x = Math.sin(t * 0.5) * 0.15;

    rings.forEach((ring, i) => {
        ring.rotation.z += ring.userData.speed;
        ring.position.y = Math.sin(t + i) * 0.2;
    });

    if (particles) {
        particles.rotation.y += 0.0008;
        particles.rotation.x = Math.sin(t * 0.2) * 0.05;
    }

    renderer.render(scene, camera);
}

// ===== Projects filter & embedded live preview modal =====
function setupProjectsInteractive() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            projectCards.forEach(card => {
                const categories = (card.dataset.category || '').split(/\s+/);
                const visible = filter === 'all' || categories.includes(filter);
                card.classList.toggle('is-hidden', !visible);
                if (visible) {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }
            });
        });
    });

    const modal = document.getElementById('project-modal');
    const modalTitle = document.getElementById('modal-project-title');
    const modalIframe = document.getElementById('modal-project-iframe');
    const modalGithub = document.getElementById('modal-github-link');
    const modalPages = document.getElementById('modal-pages-link');
    const modalLocal = document.getElementById('modal-local-link');
    const reloadBtn = document.getElementById('modal-reload-btn');
    const viewportButtons = document.querySelectorAll('[data-viewport]');

    if (!modal || !modalIframe) return;

    function openProjectModal(trigger) {
        const src = trigger.dataset.src;
        if (!src) return;

        modalTitle.textContent = trigger.dataset.title || 'Live Project Preview';
        modalIframe.src = src;
        if (modalGithub) modalGithub.href = trigger.dataset.github || '#';
        if (modalPages) modalPages.href = trigger.dataset.pages || '#';
        if (modalLocal) modalLocal.href = src;

        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
    }

    function closeProjectModal() {
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-open');
        modalIframe.src = 'about:blank';
    }

    document.querySelectorAll('.js-open-preview').forEach(el => {
        el.addEventListener('click', () => openProjectModal(el));
        el.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openProjectModal(el);
            }
        });
    });

    modal.querySelectorAll('[data-close-modal]').forEach(el => {
        el.addEventListener('click', closeProjectModal);
    });

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && modal.classList.contains('is-open')) {
            closeProjectModal();
        }
    });

    if (reloadBtn) {
        reloadBtn.addEventListener('click', () => {
            const currentSrc = modalIframe.getAttribute('src');
            if (currentSrc && currentSrc !== 'about:blank') {
                modalIframe.src = currentSrc;
            }
        });
    }

    viewportButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            viewportButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            modalIframe.classList.toggle('is-mobile', btn.dataset.viewport === 'mobile');
        });
    });
}

// ===== Boot =====
function boot() {
    setupProjectsInteractive();
    if (typeof THREE === 'undefined') {
        console.error('[ERROR] Three.js gagal dimuat. Cek koneksi internet / CDN.');
        return;
    }
    if (typeof motion === 'undefined') {
        console.warn('[WARN] Motion One gagal dimuat. Animasi entrance & scroll reveal dilewati.');
    }
    if (typeof anime === 'undefined') {
        console.warn('[WARN] Anime.js gagal dimuat. Animasi cursor dilewati.');
    }
    init();
}

if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', boot);
} else {
    boot();
}