/* Al-Mizan 4.1.0: vidro, barro e torre de sabão em três dimensões. Só baixa quando uma dessas oficinas abre (com vendor/three).
   Cada função recebe o palco e devolve { cv, pinta(estado), gira(dx, dy), proj, fim }. Sem WebGL, js/oficinas.js segue com o desenho plano. */
(function () {
    'use strict';
    const T = window.THREE, TAU = Math.PI * 2;
    const tela = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
    const tx = (c, cor) => { const t = new T.CanvasTexture(c); t.colorSpace = cor ? T.SRGBColorSpace : T.NoColorSpace; t.anisotropy = 4; return t; };
    const acaso = s => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    const solta = o => o.traverse(m => { if (m.geometry) m.geometry.dispose(); [].concat(m.material || []).forEach(k => { ['map', 'bumpMap', 'roughnessMap', 'alphaMap'].forEach(n => k[n] && k[n].dispose()); k.dispose(); }); });

    function estudio(el, luz, cam) {
        const R = new T.WebGLRenderer({ antialias: true, powerPreference: 'low-power', preserveDrawingBuffer: true }); R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = 1; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.domElement.className = 'of-3d'; R.domElement.setAttribute('aria-hidden', 'true'); el.prepend(R.domElement);
        const S = new T.Scene(), pm = new T.PMREMGenerator(R), am = new T.RoomEnvironment(), env = pm.fromScene(am, .035); S.environment = env.texture; S.environmentIntensity = luz.amb; am.dispose && am.dispose(); pm.dispose();
        const C = new T.PerspectiveCamera(cam.ang, 1, .1, 60); C.position.set(...cam.de); C.lookAt(...cam.para);
        const sol = new T.DirectionalLight(luz.cor, luz.forca); sol.position.set(...luz.de); sol.castShadow = true; sol.shadow.mapSize.set(1024, 1024); Object.assign(sol.shadow.camera, { left: -3.4, right: 3.4, top: 3.8, bottom: -3.4, near: .5, far: 16 }); sol.shadow.camera.updateProjectionMatrix(); sol.shadow.radius = 5; sol.shadow.bias = -.0006; sol.shadow.normalBias = .02; S.add(sol);
        let W = 0; const mede = w => { if (w === W) return; W = w; R.setPixelRatio(Math.min(1.75, devicePixelRatio || 1)); R.setSize(w, w, true); };
        return { R, S, C, mede, get w() { return W; }, desenha: () => R.render(S, C), fim: () => { solta(S); env.dispose(); R.dispose(); R.forceContextLoss(); R.domElement.remove(); } };
    }
    // parede e mesa numa curva só, como fundo de estúdio
    function fundo(S, a, b, luzX) {
        const c = tela(512, 512, (x, w) => { const g = x.createRadialGradient(w * luzX, w * .42, 10, w * .5, w * .5, w * .75); g.addColorStop(0, a); g.addColorStop(1, b); x.fillStyle = g; x.fillRect(0, 0, w, w); });
        const P = []; for (let i = 0; i <= 12; i++) { const t = i / 12 * Math.PI / 2; P.push([Math.sin(t) * 1.6, 1.6 - Math.cos(t) * 1.6]); } const pts = [[-9, 0], [0, 0], ...P.slice(1), [1.6, 9]], g = new T.PlaneGeometry(18, 1, 1, pts.length - 1), p = g.attributes.position; pts.forEach((q, i) => { for (let k = 0; k < 2; k++) p.setXYZ(i * 2 + k, k ? 9 : -9, q[1], -2.4 - q[0]); }); g.computeVertexNormals();
        const m = new T.Mesh(g, new T.MeshStandardMaterial({ map: tx(c, true), roughness: .95, envMapIntensity: .55, side: T.DoubleSide })); m.receiveShadow = true; S.add(m); return m;
    }

    // ---------- vaso: parede de verdade, por dentro e por fora ----------
    const COR = [['#2fb4c4', '#19a9bd', 1], ['#2a4fd0', '#2346d8', .8], ['#d98a22', '#e0a030', .9], ['#5fae7c', '#45a868', 1.1]];
    function vaso(el) {
        const E = estudio(el, { amb: .6, cor: '#fff1dc', forca: 1.7, de: [-4.4, 5.2, 2.6] }, { ang: 27, de: [0, 3.75, 7.1], para: [0, 1.4, 0] }), { S } = E; fundo(S, '#fbf4e4', '#cdbb99', .36);
        const G = new T.Group(); S.add(G); let marca = '', mats = [];
        const brilho = tela(256, 256, (x, w) => { const g = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(.45, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, w); }), mancha = new T.Mesh(new T.PlaneGeometry(2, 2), new T.MeshBasicMaterial({ map: tx(brilho, true), transparent: true, depthWrite: false })); mancha.rotation.x = -Math.PI / 2; mancha.position.y = .006; S.add(mancha); const pe = new T.Mesh(new T.PlaneGeometry(2, 2), new T.MeshBasicMaterial({ map: tx(brilho, true), color: '#2a1a0c', transparent: true, opacity: .5, depthWrite: false })); pe.rotation.x = -Math.PI / 2; pe.position.y = .009; S.add(pe);
        // sulcos do torno e faixa riscada com pente
        const sulco = seco => tela(1024, 1024, (x, w) => { x.fillStyle = '#808080'; x.fillRect(0, 0, w, w); const r = acaso(9); for (let y = 0; y < w; y += 3) { const v = 128 + Math.sin(y * .19) * 26 + (r() - .5) * 34; x.fillStyle = `rgb(${v | 0},${v | 0},${v | 0})`; x.fillRect(0, y, w, 3); } for (let i = 0; i < 9000; i++) { const v = r() * 255 | 0; x.fillStyle = `rgba(${v},${v},${v},.22)`; x.fillRect(r() * w, r() * w, 2 + r() * 3, 1.5); } x.strokeStyle = '#181818'; x.lineWidth = 5; const y0 = w * .4, y1 = w * .5; [y0 - 12, y1 + 12].forEach(y => { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); }); for (let i = 0; i < 24; i++) for (let k = 0; k < 3; k++) [1, -1].forEach(s => { const a = i * w / 24 + k * 9, b = w / 24; x.beginPath(); x.moveTo(a, s > 0 ? y0 : y1); x.lineTo(a + b, s > 0 ? y1 : y0); x.stroke(); }); });
        const barroCor = c => tela(512, 512, (x, w) => { x.fillStyle = c; x.fillRect(0, 0, w, w); const r = acaso(17); for (let i = 0; i < 5200; i++) { x.fillStyle = r() < .5 ? 'rgba(255,225,190,.045)' : 'rgba(30,10,0,.055)'; x.beginPath(); x.ellipse(r() * w, r() * w, 1 + r() * 9, 1 + r() * 4, 0, 0, TAU); x.fill(); } });
        const raio = (p, t) => { const n = p.length - 1, i = Math.max(0, Math.min(n - 1, Math.floor(t * n))), u = t * n - i, k = j => p[Math.max(0, Math.min(n, j))], a = k(i - 1), b = k(i), c = k(i + 1), d = k(i + 2); return Math.max(.02, .5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u * u * u)) * 3.9; };
        const ALT = 2.75, ESP = .07;
        function faz(st) {
            solta(G); G.clear(); const vid = st.m < 4, V = T.Vector2, n = 96, fora = [new V(0, .05), new V(raio(st.p, 0) * .62, .045), new V(raio(st.p, 0) * .9, .012)], ty = t => .03 + t * ALT;
            for (let i = 0; i <= n; i++) fora.push(new V(raio(st.p, i / n), ty(i / n))); const rb = raio(st.p, 1); for (let i = 1; i <= 6; i++) { const a = i / 6 * Math.PI; fora.push(new V(rb - ESP / 2 + Math.cos(a) * ESP / 2, ty(1) + Math.sin(a) * ESP * .55)); }
            const den = []; for (let i = n; i >= 0; i--) { const t = i / n; if (t < .035) break; den.push(new V(Math.max(.012, raio(st.p, t) - ESP), ty(t))); } den.push(new V(Math.max(.01, den[den.length - 1].x * .7), ty(.026)), new V(0, ty(.024)));
            let m, md;
            if (vid) { const [c, at, dist] = COR[st.m]; m = new T.MeshPhysicalMaterial({ color: '#ffffff', transmission: 1, roughness: .045, ior: 1.48, thickness: .34, attenuationColor: at, attenuationDistance: dist * .95, specularIntensity: 1, envMapIntensity: 1.35, side: T.DoubleSide }); md = m; mancha.material.color.set(c); mancha.material.opacity = .62; }
            else { const c = st.m === 4 ? '#a9583a' : '#46403b'; m = new T.MeshStandardMaterial({ map: tx(barroCor(c), true), bumpMap: tx(sulco(), false), bumpScale: 2.2, roughness: .88, envMapIntensity: .7 }); md = new T.MeshStandardMaterial({ color: st.m === 4 ? '#9c5231' : '#3a3530', roughness: .95, side: T.DoubleSide, envMapIntensity: .5 }); mancha.material.color.set('#3a2410'); mancha.material.opacity = .42; }
            const A = new T.Mesh(new T.LatheGeometry(fora, 112), m), D = new T.Mesh(new T.LatheGeometry(den, 112), md); A.castShadow = A.receiveShadow = true; G.add(A, D); if (vid) A.receiveShadow = false;
            if (st.alça) { const ta = .86, tb = .4, ra = raio(st.p, ta), rc = raio(st.p, tb), W3 = T.Vector3, far = Math.max(ra, rc, raio(st.p, .63)) + .34, cv = new T.CatmullRomCurve3([new W3(ra - .035, ty(ta), 0), new W3(ra + .2, ty(ta) + .09, 0), new W3(far, ty(.75), 0), new W3(far - .02, ty(.6), 0), new W3(rc + .16, ty(tb) + .1, 0), new W3(rc - .035, ty(tb), 0)]), h = new T.Mesh(new T.TubeGeometry(cv, 72, .075, 18, false), m); h.castShadow = true; G.add(h); [[ra, ta], [rc, tb]].forEach(([r, t]) => { const b = new T.Mesh(new T.SphereGeometry(.115, 24, 16), m); b.scale.set(.6, 1.15, 1); b.position.set(r + .005, ty(t), 0); G.add(b); }); }
            if (vid) { // fio de vidro claro enrolado e bolhas presas na parede
                const pf = []; for (let i = 0; i <= 260; i++) { const k = i / 260, t = .72 + k * .13, a = k * TAU * 4, r = raio(st.p, t) + .012; pf.push(new T.Vector3(Math.cos(a) * r, ty(t), Math.sin(a) * r)); } const fio = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pf), 420, .017, 8, false), new T.MeshPhysicalMaterial({ color: '#f4fbff', roughness: .12, transparent: true, opacity: .82, envMapIntensity: 1.4 })); G.add(fio);
                const r = acaso(31), bo = new T.InstancedMesh(new T.SphereGeometry(1, 10, 8), new T.MeshPhysicalMaterial({ color: '#ffffff', roughness: .02, transparent: true, opacity: .5, envMapIntensity: 2 }), 70), M4 = new T.Matrix4(), q = new T.Quaternion(); for (let i = 0; i < 70; i++) { const t = .05 + r() * .86, a = r() * TAU, s = .006 + r() * r() * .02, R0 = raio(st.p, t) - ESP * .45; M4.compose(new T.Vector3(Math.cos(a) * R0, ty(t), Math.sin(a) * R0), q, new T.Vector3(s, s * 1.5, s)); bo.setMatrixAt(i, M4); } G.add(bo); }
            const b0 = raio(st.p, 0); mancha.scale.set(b0 * 2.1 + .6, b0 * 1.5 + .4, 1); pe.scale.set(b0 * 1.32, b0 * 1.32, 1); mancha.position.set(.42, .006, -.3);
        }
        const v = new T.Vector3(), LADO = 1; return { cv: E.R.domElement,
            pinta(st, w) { E.mede(w); const k = st.m + '|' + st.alça + '|' + st.p.map(x => x.toFixed(3)).join(); if (k !== marca) { marca = k; faz(st); } G.rotation.y = st.t; E.desenha(); },
            // onde cai na tela o ponto i do contorno, do lado esquerdo
            proj(r, i, w) { E.C.updateMatrixWorld(); v.set(-LADO * r * 3.9, .03 + i / 7 * ALT, 0).project(E.C); return [(v.x + 1) / 2 * w, (1 - v.y) / 2 * w]; },
            raioDe(px, i, w) { const a = this.proj(0, i, w)[0], b = this.proj(.3, i, w)[0]; return (a - px) / (a - b) * .3; }, fim: E.fim };
    }

    // ---------- torre de sabão ----------
    function torre(el) {
        const E = estudio(el, { amb: .42, cor: '#ffeccb', forca: 2.9, de: [-4.8, 5.2, 2.6] }, { ang: 31, de: [.22, 3.9, 7.9], para: [.22, 1.28, 0] }), { S } = E; fundo(S, '#e6dabd', '#a08a66', .3);
        const G = new T.Group(); G.position.set(-.55, 0, -.2); S.add(G); const M = 16, MX = 12, R0 = 1.3, al = .245;
        const placa = g => tela(256, 256, (x, w) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, w); x.strokeStyle = '#8a8a8a'; x.lineWidth = 5; x.strokeRect(20, 20, w - 40, w - 40); const u = (w - 68) / 9; x.fillStyle = '#7c7c7c'; g.forEach((l, b) => l.forEach((z, a) => { if (z) x.fillRect(34 + a * u, 34 + b * u, u + .6, u + .6); })); });
        const cor = g => tela(256, 256, (x, w) => { x.fillStyle = '#d3ca9e'; x.fillRect(0, 0, w, w); const r = acaso(5); for (let i = 0; i < 700; i++) { x.fillStyle = r() < .5 ? 'rgba(255,255,240,.10)' : 'rgba(110,105,55,.07)'; x.beginPath(); x.arc(r() * w, r() * w, 1 + r() * 9, 0, TAU); x.fill(); } x.globalAlpha = .3; x.fillStyle = '#7f7744'; const u = (w - 68) / 9; g.forEach((l, b) => l.forEach((z, a) => { if (z) x.fillRect(34 + a * u, 34 + b * u, u + .6, u + .6); })); x.strokeStyle = '#7f7744'; x.lineWidth = 5; x.strokeRect(20, 20, w - 40, w - 40); });
        const lado = new T.MeshPhysicalMaterial({ color: '#d6cda0', roughness: .56, sheen: .3, sheenColor: '#fff6d0', envMapIntensity: .8 }), topo = new T.MeshPhysicalMaterial({ color: '#ffffff', roughness: .52, envMapIntensity: .8 }); let marca = '', vao = '';
        const mats = [lado, lado, topo, lado, lado, lado], pilha = new T.InstancedMesh(new T.RoundedBoxGeometry(1, 1, 1, 2, .07), mats, M * MX); pilha.castShadow = pilha.receiveShadow = true; G.add(pilha);
        const um = new T.Mesh(new T.RoundedBoxGeometry(1.02, .42, 1.02, 4, .06), mats); um.castShadow = um.receiveShadow = true; um.position.set(1.62, .5, 1.15); um.rotation.set(1.0, -.32, .02, 'YXZ'); S.add(um); const calco = new T.Mesh(new T.RoundedBoxGeometry(.82, .3, .36, 4, .05), mats); calco.castShadow = calco.receiveShadow = true; calco.position.set(1.53, .15, .72); calco.rotation.y = -.32; S.add(calco);
        const m4 = new T.Matrix4(), q = new T.Quaternion(), eixo = new T.Vector3(0, 1, 0), c = new T.Color();
        function monta(st) { const r = acaso(77); let i = 0; for (let l = 0; l < MX; l++) { const R = R0 * (1 - l * .036), of = l % 2 ? Math.PI / M : 0, larg = TAU * R / M * (1 - st.v); for (let k = 0; k < M; k++, i++) { const a = k / M * TAU + of + (r() - .5) * .018, e = 1 + (r() - .5) * .04; q.setFromAxisAngle(eixo, -a + Math.PI / 2 + (r() - .5) * .05); m4.compose(new T.Vector3(Math.cos(a) * R, l * al + al / 2 - .002, Math.sin(a) * R), q, new T.Vector3(larg * e, al * .985, .36 * e)); pilha.setMatrixAt(i, m4); pilha.setColorAt(i, c.setHSL(.145 + r() * .02, .32 + r() * .1, .9 + r() * .08)); } } pilha.instanceMatrix.needsUpdate = true; pilha.instanceColor.needsUpdate = true; pilha.computeBoundingSphere(); }
        return { cv: E.R.domElement, pinta(st, w, f) { E.mede(w); const k = st.g.map(l => l.join('')).join(''); if (k !== marca) { marca = k; ['map', 'bumpMap'].forEach(n => topo[n] && topo[n].dispose()); topo.map = tx(cor(st.g), true); topo.bumpMap = tx(placa(st.g), false); topo.bumpScale = 5; topo.needsUpdate = true; } if (vao !== st.v) { vao = st.v; monta(st); } pilha.count = Math.max(1, Math.round(st.n * M * f)); G.rotation.y = st.t || 0; E.desenha(); }, fim: E.fim };
    }
    window.OF3D = { vaso, torre };
})();
