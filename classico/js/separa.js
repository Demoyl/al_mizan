/* Al-Mizan 4.9.4 guardado: mora no mesmo endereço do oficial, então o navegador daria a mesma memória aos dois.
   Aqui ele LÊ o que o oficial guardou, mas tudo o que escreve ou apaga fica na gaveta "classico:". O oficial nunca é tocado.
   Precisa ser o PRIMEIRO script da página. */
(function () {
    'use strict';
    const P = 'classico:', FORA = '\u0000fora', S = Storage.prototype, nat = { get: S.getItem, set: S.setItem, rem: S.removeItem, key: S.key, len: Object.getOwnPropertyDescriptor(S, 'length').get }, TETO = 1000000;
    const todas = s => { const r = []; for (let i = 0, n = nat.len.call(s); i < n; i++) { const k = nat.key.call(s, i); if (k !== null) r.push(k); } return r; };
    const doOficial = k => !/^(novo|classico):/.test(k);
    const le = (s, k) => { const v = nat.get.call(s, P + k); return v === FORA ? null : v !== null ? v : doOficial(k) ? nat.get.call(s, k) : null; };
    const vejo = s => { const r = new Set(); todas(s).forEach(k => { const n = k.startsWith(P) ? k.slice(P.length) : doOficial(k) ? k : null; if (n !== null && le(s, n) !== null) r.add(n); }); return [...r]; };
    S.getItem = function (k) { return le(this, String(k)); };
    S.setItem = function (k, v) {
        const eu = P + k; v = String(v); let t = eu.length + v.length;
        todas(this).forEach(x => { if (x.startsWith(P) && x !== eu) t += x.length + nat.get.call(this, x).length; });
        if (t > TETO) throw new DOMException('O espaço da versão guardada encheu', 'QuotaExceededError');
        nat.set.call(this, eu, v);
    };
    S.removeItem = function (k) { k = String(k); if (doOficial(k) && nat.get.call(this, k) !== null) nat.set.call(this, P + k, FORA); else nat.rem.call(this, P + k); };
    S.key = function (i) { const k = vejo(this)[i]; return k === undefined ? null : k; };
    S.clear = function () { vejo(this).forEach(k => this.removeItem(k)); };
    Object.defineProperty(S, 'length', { configurable: true, enumerable: true, get() { return vejo(this).length; } });
    // avisos entre abas: a versão guardada não precisa deles
    window.addEventListener('storage', e => e.stopImmediatePropagation(), true);
    if (window.indexedDB) { const F = IDBFactory.prototype, ab = F.open, ap = F.deleteDatabase; F.open = function (n, v) { return v === undefined ? ab.call(this, P + n) : ab.call(this, P + n, v); }; F.deleteDatabase = function (n) { return ap.call(this, P + n); }; }
})();
