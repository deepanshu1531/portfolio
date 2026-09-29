const nav = document.getElementById('nav'), menu = document.getElementById('menu'), mobile = document.getElementById('mobileMenu'), topBtn = document.getElementById('top'), theme = document.getElementById('theme');
window.addEventListener('scroll', () => { nav.classList.toggle('scrolled', scrollY > 20); topBtn.classList.toggle('show', scrollY > 500) }, { passive: true });
menu.addEventListener('click', () => mobile.classList.toggle('open')); mobile.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobile.classList.remove('open')));
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target) } }), { threshold: .1 }); document.querySelectorAll('.reveal').forEach(e => io.observe(e));
const words = ['Java & Spring Boot', 'React.js & TypeScript', 'REST APIs & Microservices', 'MongoDB & MySQL', 'Docker & GCP']; let wi = 0, ci = 0, del = false; const typing = document.getElementById('typing'); function type() { const w = words[wi]; typing.textContent = del ? w.slice(0, ci - 1) : w.slice(0, ci + 1); ci += del ? -1 : 1; if (!del && ci === w.length) { del = true; setTimeout(type, 1500); return } if (del && ci === 0) { del = false; wi = (wi + 1) % words.length } setTimeout(type, del ? 45 : 85) } type();
const stage = document.getElementById('portraitStage'), visual = document.getElementById('heroVisual'); function tilt(x, y) { const r = visual.getBoundingClientRect(); const px = (x - r.left) / r.width - .5, py = (y - r.top) / r.height - .5; stage.style.transform = `rotateY(${px * 9}deg) rotateX(${py * -7}deg)` } visual.addEventListener('pointermove', e => tilt(e.clientX, e.clientY)); visual.addEventListener('pointerleave', () => stage.style.transform = 'rotateY(0deg) rotateX(0deg)');
const filters = document.querySelectorAll('.filter'), cards = document.querySelectorAll('.project'); filters.forEach(f => f.addEventListener('click', () => { filters.forEach(x => x.classList.remove('active')); f.classList.add('active'); const key = f.dataset.filter; cards.forEach(c => { const show = key === 'all' || c.dataset.type.split(' ').includes(key); c.classList.toggle('hidden', !show) }) }));
const themeKey = 'dv-theme-v8'; const saved = localStorage.getItem(themeKey); if (saved === 'light') document.body.classList.add('light'); theme.textContent = document.body.classList.contains('light') ? '☀' : '☾'; theme.title = document.body.classList.contains('light') ? 'Switch to dark mode' : 'Switch to light mode'; theme.addEventListener('click', () => { document.body.classList.toggle('light'); const light = document.body.classList.contains('light'); localStorage.setItem(themeKey, light ? 'light' : 'dark'); theme.textContent = light ? '☀' : '☾'; theme.title = light ? 'Switch to dark mode' : 'Switch to light mode' });

/* V6 patch: real GLB hero — front-facing, draggable, auto-rotating, correctly framed. */
(function () {
    const canvas = document.getElementById('hero3d'), host = document.getElementById('heroVisual'), status = document.getElementById('modelStatus');
    if (!canvas || !host) return;
    const setStatus = (text, kind = '') => { if (!status) return; status.querySelector('span:last-child').textContent = text; status.classList.remove('error', 'ready'); if (kind) status.classList.add(kind); };
    if (!window.THREE || !THREE.GLTFLoader || !THREE.DRACOLoader) { setStatus('3D ENGINE UNAVAILABLE', 'error'); return; }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' }); } catch (e) { setStatus('WEBGL FALLBACK', 'error'); return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.62;
    renderer.setClearColor(0x000000, 0);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, .05, 100);
    camera.position.set(0, 0.08, 9.8);
    const root = new THREE.Group(); scene.add(root);
    const modelRoot = new THREE.Group(); root.add(modelRoot);

    const hemi = new THREE.HemisphereLight(0xf1f5ff, 0x090d18, 0.72); scene.add(hemi);
    const key = new THREE.DirectionalLight(0xffffff, 1.15); key.position.set(3, 5, 6); scene.add(key);
    const rim = new THREE.PointLight(0xb9f34a, 0.72, 11); rim.position.set(-2, 2, 3); scene.add(rim);
    const cool = new THREE.PointLight(0x72a7ff, 0.45, 12); cool.position.set(3, -1, 2); scene.add(cool);

    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.75, .008, 8, 140), new THREE.MeshBasicMaterial({ color: 0xd9ff63, transparent: true, opacity: .32 }));
    ring1.rotation.x = .28; ring1.rotation.y = -.5; ring1.position.z = -.8; root.add(ring1);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.15, .006, 8, 140), new THREE.MeshBasicMaterial({ color: 0x8ea7ff, transparent: true, opacity: .25 }));
    ring2.rotation.x = -.35; ring2.rotation.y = .55; ring2.position.z = -1.05; root.add(ring2);
    const ring3 = new THREE.Mesh(new THREE.TorusGeometry(3.55, .004, 8, 140), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .09 }));
    ring3.rotation.x = .8; ring3.rotation.z = .3; ring3.position.z = -1.3; root.add(ring3);
    const dots = new THREE.BufferGeometry(), count = 220, pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) { pos[i * 3] = (Math.random() - .5) * 7; pos[i * 3 + 1] = (Math.random() - .5) * 7; pos[i * 3 + 2] = (Math.random() - .5) * 4 - 1; }
    dots.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(dots, new THREE.PointsMaterial({ color: 0xd9ff63, size: .018, transparent: true, opacity: .55 })); scene.add(pts);

    const draco = new THREE.DRACOLoader();
    draco.setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/libs/draco/');
    const loader = new THREE.GLTFLoader(); loader.setDRACOLoader(draco);

    let model = null, mixer = null, t = 0;
    let baseYaw = Math.PI / 2; // The supplied GLB arrives side-on; this turns its face toward the camera.
    let autoYaw = 0;
    let dragYaw = 0;
    let targetTiltX = 0, targetTiltY = 0, tiltX = 0, tiltY = 0;
    let dragging = false, dragStartX = 0, dragStartYaw = 0;
    let autoRotate = !reduce;

    // Cache the fallback cutout so we can match its on-screen box.
    const fallbackImg = host.querySelector('.portrait-fallback img:not(.depth)');

    function getFallbackRect() {
        // Returns the cutout's bounding box in CSS pixels, relative to the canvas host.
        if (!fallbackImg) return null;
        const hostRect = host.getBoundingClientRect();
        const imgRect = fallbackImg.getBoundingClientRect();
        return {
            // position within the host (canvas) element
            left: imgRect.left - hostRect.left,
            top: imgRect.top - hostRect.top,
            width: imgRect.width,
            height: imgRect.height,
            // host dimensions (for NDC conversion)
            hostW: hostRect.width,
            hostH: hostRect.height
        };
    }

    function frameModel(obj) {
        // 1. Natural size of the loaded model
        const box = new THREE.Box3().setFromObject(obj);
        const size = box.getSize(new THREE.Vector3());
        const natH = Math.max(size.y, 0.001);
        const natW = Math.max(size.x, 0.001);

        // 2. Measure the CSS fallback so the GLB lands on the same pixels.
        const r = getFallbackRect();

        let targetWorldH, targetWorldW, offsetX = 0, offsetY = 0;

        if (r) {
            // Convert the fallback's pixel height to world units at the model's plane.
            // Camera FOV is vertical, so:
            //   worldHeightAtZ = 2 * tan(fov/2) * distanceFromCamera
            const dist = camera.position.z; // camera looks down -Z, model sits near z≈0
            const fovRad = THREE.MathUtils.degToRad(camera.fov);
            const worldH = 2 * Math.tan(fovRad / 2) * dist;
            const worldW = worldH * camera.aspect;

            const pxToWorldY = worldH / r.hostH;
            const pxToWorldX = worldW / r.hostW;

            targetWorldH = r.height * pxToWorldY;
            targetWorldW = r.width * pxToWorldX;

            // Center of the fallback image, in host pixels:
            const cxPx = r.left + r.width / 2;
            const cyPx = r.top + r.height / 2;

            // Convert that center to world offsets from the canvas center.
            // Screen +X → world +X; screen +Y (down) → world -Y.
            offsetX = (cxPx - r.hostW / 2) * pxToWorldX;
            offsetY = -(cyPx - r.hostH / 2) * pxToWorldY;
        } else {
            // No fallback available — fall back to the old behavior.
            targetWorldH = 4.35;
            targetWorldW = (natW / natH) * targetWorldH;
        }

        // 3. Uniform scale so the model's HEIGHT matches the cutout.
        //    (If the GLB is wider than the cutout, height-match still looks right.)
        const scale = targetWorldH / natH;
        obj.scale.setScalar(scale);
        obj.updateMatrixWorld(true);

        // 4. Re-center: shift so the model's center sits at the desired world offset.
        const box2 = new THREE.Box3().setFromObject(obj);
        const center = box2.getCenter(new THREE.Vector3());

        obj.position.set(
            offsetX - center.x,
            offsetY - center.y,
            -center.z
        );

        // 5. Material tuning (unchanged).
        obj.traverse(n => {
            if (n.isMesh) {
                n.frustumCulled = false;
                const mats = Array.isArray(n.material) ? n.material : [n.material];
                mats.forEach(m => {
                    if (!m) return;
                    m.side = THREE.FrontSide;
                    if ('emissiveIntensity' in m) m.emissiveIntensity = Math.min(m.emissiveIntensity || 0, 0.12);
                    if ('roughness' in m) m.roughness = Math.max(m.roughness || 0, 0.48);
                    if ('metalness' in m) m.metalness = Math.min(m.metalness || 0, 0.32);
                    m.needsUpdate = true;
                });
            }
        });
    }
    function updateSceneTheme() {
        const light = document.body.classList.contains('light');
        renderer.toneMappingExposure = light ? 0.72 : 0.62;
        hemi.intensity = light ? 0.52 : 0.72;
        hemi.color.set(light ? 0xffffff : 0xf1f5ff); hemi.groundColor.set(light ? 0x667085 : 0x090d18);
        key.intensity = light ? 0.92 : 1.15; key.color.set(light ? 0xfffbf2 : 0xffffff);
        rim.intensity = light ? 0.48 : 0.72; rim.color.set(light ? 0x635bff : 0xb9f34a);
        cool.intensity = light ? 0.28 : 0.45; cool.color.set(light ? 0x0ea5a4 : 0x72a7ff);
        ring1.material.color.set(light ? 0x635bff : 0xb9f34a); ring1.material.opacity = light ? .24 : .32;
        ring2.material.color.set(light ? 0x0ea5a4 : 0x72a7ff); ring2.material.opacity = light ? .20 : .25;
        pts.material.color.set(light ? 0x635bff : 0xb9f34a); pts.material.opacity = light ? .34 : .55;
    }
    updateSceneTheme();
    new MutationObserver(updateSceneTheme).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    function loadModel() {
        setStatus('LOADING 3D MODEL');
        loader.load('assets/models/deepanshu.glb', gltf => {
            model = gltf.scene;
            modelRoot.add(model);

            // Wait one frame so the fallback <img> has its final layout box.
            requestAnimationFrame(() => {
                frameModel(model);
                modelRoot.rotation.y = baseYaw;
                host.classList.add('model-loaded');
                setStatus('3D MODEL READY', 'ready');
                setTimeout(() => status && status.classList.add('ready'), 700);
            });

            if (gltf.animations && gltf.animations.length) {
                mixer = new THREE.AnimationMixer(model);
                gltf.animations.forEach(a => mixer.clipAction(a).play());
            }
        }, xhr => { if (xhr.total) setStatus('LOADING 3D MODEL ' + Math.round(xhr.loaded / xhr.total * 100) + '%'); }, err => { console.error('GLB load failed', err); setStatus('3D FALLBACK ACTIVE', 'error'); });
    }
    loadModel();

    function resize() {
        const r = host.getBoundingClientRect();
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(Math.max(1, r.width), Math.max(1, r.height), false);
        camera.aspect = Math.max(.5, r.width / Math.max(1, r.height));
        camera.updateProjectionMatrix();

        // Re-align the GLB to the (possibly moved) fallback box.
        if (model) frameModel(model);
    }
    function setPointer(x, y) { const r = host.getBoundingClientRect(); targetTiltY = ((x - r.left) / r.width - .5) * 0.14; targetTiltX = -((y - r.top) / r.height - .5) * 0.08; }
    canvas.addEventListener('pointermove', e => { setPointer(e.clientX, e.clientY); if (dragging && model) { dragYaw = dragStartYaw + (e.clientX - dragStartX) * 0.009; } }, { passive: true });
    canvas.addEventListener('pointerleave', () => { if (!dragging) { targetTiltX = 0; targetTiltY = 0; } }, { passive: true });
    canvas.addEventListener('pointerdown', e => { dragging = true; autoRotate = false; dragStartX = e.clientX; dragStartYaw = dragYaw; canvas.setPointerCapture?.(e.pointerId); canvas.style.cursor = 'grabbing'; });
    const endDrag = e => { if (!dragging) return; dragging = false; canvas.releasePointerCapture?.(e.pointerId); canvas.style.cursor = 'grab'; setTimeout(() => { if (!dragging && !reduce) autoRotate = true; }, 900); };
    canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag);
    canvas.addEventListener('wheel', e => { e.preventDefault(); dragYaw += e.deltaY * .002; autoRotate = false; clearTimeout(canvas._wheelTimer); canvas._wheelTimer = setTimeout(() => { if (!reduce) autoRotate = true; }, 900); }, { passive: false });
    window.addEventListener('resize', resize, { passive: true }); resize();

    function render() {
        requestAnimationFrame(render); t += .006;
        if (autoRotate && !dragging) autoYaw += 0.0032;
        tiltX += (targetTiltX - tiltX) * .06; tiltY += (targetTiltY - tiltY) * .06;
        if (model) { modelRoot.rotation.y = baseYaw + autoYaw + dragYaw; modelRoot.rotation.x = tiltX; modelRoot.rotation.z = tiltY; }
        if (!reduce) { ring1.rotation.z = t * .16; ring2.rotation.z = -t * .11; ring3.rotation.z = t * .07; pts.rotation.y = t * .025; }
        if (mixer) mixer.update(.016);
        renderer.render(scene, camera);
    }
    render();
})();

/* Project case studies */
(function () {
    const data = [
        { title: 'DDCS Rule PAPI and GTU Fullfillment PAPI', type: 'Fullstack', org: 'Wipro Client Project - Rule PAPI and Fullfilment PAPI', year: '2026', desc: 'A digital onboarding and workflow orchestration platform used for customer onboarding journeys, request validation, workflow management, notification processing, and integration with downstream fulfillment services and a backend fulfillment platform.', tags: ['Java', 'Spring Boot', 'SQL', 'Microservices', 'REST API'] },
        { title: 'ES - Event Management & Automation System', type: 'Fullstack', org: 'Clinet Client Project - ES', year: '2023', desc: 'An automated platform for event planning, registration, ticketing, and management with real-time analytics to track performance.', tags: ['Java', 'Spring Boot', 'React.js', 'SQL', 'Microservices', 'REST API'] },
        { title: 'Spectrum Application', type: 'Fullstack', org: 'TCS Client Project - Spectrum Application', year: '2022', desc: 'Developed a comprehensive full-stack application for GIA with robust architecture, featuring advanced data processing and user management capabilities.', tags: ['Java', 'Spring Boot', 'React.js', 'SQL'] },
        { title: 'CSC API', type: 'Backend', org: 'Wipro Client Project - CSC API', year: '2021', desc: 'Backend system created to manage comprehensive project details and employee information for client projects. The system streamlines operations by automating workflows, ensuring data accuracy, and providing secure APIs for seamless integration with other modules.', tags: ['Java', 'Spring Boot', 'SQL', 'Microservices', 'REST API'] },
        { title: 'Issue Tracking Application', type: 'Frontend', org: 'Wipro - FED Training Capstone Project', year: '2020', desc: 'A comprehensive issue tracking system allowing authenticated users to manage issues with full CRUD operations. Features user authentication, real-time updates, and intuitive interface design.', tags: ['React.js', 'JSON Server', 'REST API', 'Authentication'] },
        { title: 'Image Slider', type: 'Frontend', org: 'Wipro - Microsoft Project', year: '2021', desc: 'A dynamic React application component that randomly selects and displays images from a collection of 1000+ internet images, featuring smooth transitions and responsive design.', tags: ['React.js', 'JavaScript', 'CSS3', 'API Integration'] },
        { title: 'Friday AI - Chatbot', type: 'Fullstack', org: 'Personal Project', year: '2025', desc: 'An intelligent chatbot application with 3D avatar interface, natural language processing, and voice interaction capabilities for enhanced user experience.', tags: ['Next.js', 'TypeScript', 'MongoDB', 'AI/ML'] },
        { title: 'RTCT - Real Time Collaboration Tool', type: 'Fullstack', org: 'Personal Project', year: '2025', desc: 'A real-time collaboration platform with task tracking, file sharing, and communication features designed for remote teams and distributed workflows.', tags: ['React.js', 'Java', 'Spring Boot', 'MongoDB'] },
        { title: 'Eisteddfod Web Application', type: 'Fullstack', org: 'Personal Project', year: '2023', desc: 'A comprehensive school web application with various modules for administration, teachers, and students, featuring grade management and communication tools.', tags: ['Node.js', 'Hapi.js', 'React.js', 'MongoDB'] },
        { title: 'Billbook', type: 'Fullstack', org: 'Personal Project', year: '2024', desc: 'A REST Web application for managing customer and sales details of a jewelry shop with Google Sheets as database, featuring inventory and billing management.', tags: ['Google Apps Script', 'React.js', 'Google Sheets API', 'REST API'] },
        { title: 'MyBrowser-Editor', type: 'Frontend', org: 'Personal Project', year: '2024', desc: 'A powerful React component designed for rich text and Java code editing, featuring Monaco Editor integration with syntax highlighting, theme toggling, and advanced formatting options.', tags: ['React.js', 'Monaco Editor', 'JavaScript', 'CSS3'] }
    ];
    const modal = document.getElementById('projectModal'), title = document.getElementById('modalTitle'), meta = document.getElementById('modalMeta'), desc = document.getElementById('modalDescription'), client = document.getElementById('modalClient'), tags = document.getElementById('modalTags'), idx = document.getElementById('modalIndex');
    function open(i) { const p = data[i]; if (!p) return; idx.textContent = String(i + 1).padStart(2, '0'); title.textContent = p.title; desc.textContent = p.desc; client.textContent = p.org; meta.innerHTML = '';[p.type, p.year, p.org].forEach(x => { const s = document.createElement('span'); s.textContent = x; meta.appendChild(s) }); tags.innerHTML = ''; p.tags.forEach(x => { const s = document.createElement('span'); s.textContent = x; tags.appendChild(s) }); modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); document.body.classList.add('modal-open'); modal.querySelector('.modal-close').focus(); }
    function close() { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); document.body.classList.remove('modal-open'); }
    document.querySelectorAll('.case-btn').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); open(Number(b.dataset.project)) }));
    modal.querySelectorAll('[data-close-modal]').forEach(el => el.addEventListener('click', close));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) close() });
})();