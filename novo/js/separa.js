/* Al-Mizan NOVO: gaveta separada. O oficial, o teste e o novo moram no mesmo endereço, então o navegador daria a mesma memória aos três.
   Aqui tudo o que o novo guarda leva a marca "novo:" e ele só enxerga o que tem essa marca. Precisa ser o PRIMEIRO script da página.
   Se um dia o novo virar oficial, tirar este arquivo e a linha dele no index.html. */
(function () {
    'use strict';
    const P = 'novo:', S = Storage.prototype, nat = { get: S.getItem, set: S.setItem, rem: S.removeItem, key: S.key, len: Object.getOwnPropertyDescriptor(S, 'length').get };
    const TETO = 2000000;   // letras: o espaço (uns 5 milhões) é dividido com o oficial, então o novo não pode tomar tudo
    const minhas = s => { const r = []; for (let i = 0, n = nat.len.call(s); i < n; i++) { const k = nat.key.call(s, i); if (k !== null && k.startsWith(P)) r.push(k); } return r; };
    S.getItem = function (k) { return nat.get.call(this, P + k); };
    S.removeItem = function (k) { nat.rem.call(this, P + k); };
    S.setItem = function (k, v) {
        const eu = P + k; v = String(v);
        let t = eu.length + v.length; minhas(this).forEach(x => { if (x !== eu) t += x.length + nat.get.call(this, x).length; });
        if (t > TETO) throw new DOMException('O espaço do site novo encheu', 'QuotaExceededError');
        nat.set.call(this, eu, v);
    };
    S.key = function (i) { const k = minhas(this)[i]; return k === undefined ? null : k.slice(P.length); };
    S.clear = function () { minhas(this).forEach(k => nat.rem.call(this, k)); };
    Object.defineProperty(S, 'length', { configurable: true, enumerable: true, get() { return minhas(this).length; } });
    // aviso entre abas: só passa o que é do novo, já sem a marca
    window.addEventListener('storage', e => {
        if (e.key === null || e._nv) return;
        e.stopImmediatePropagation();
        if (!e.key.startsWith(P)) return;
        const n = new StorageEvent('storage', { key: e.key.slice(P.length), oldValue: e.oldValue, newValue: e.newValue, url: e.url, storageArea: e.storageArea }); n._nv = true; window.dispatchEvent(n);
    }, true);
    if (window.indexedDB) { const F = IDBFactory.prototype, ab = F.open, ap = F.deleteDatabase; F.open = function (n, v) { return v === undefined ? ab.call(this, P + n) : ab.call(this, P + n, v); }; F.deleteDatabase = function (n) { return ap.call(this, P + n); }; }
})();
