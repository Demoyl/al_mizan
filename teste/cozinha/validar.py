#!/usr/bin/env python3
"""Valida teste/cozinha/indice.json e os lotes em teste/cozinha/lotes/*.json.

Uso:  python3 validar.py            (a partir de qualquer pasta)
Sai com código 0 se tudo passar e 1 se houver erro. Sem dependências.
"""
import json
import os
import re
import sys

BASE = os.path.dirname(os.path.abspath(__file__))
ARABE = re.compile(r"[\u0600-\u06FF]")
ISO_DUR = re.compile(r"^PT(?=\d)(\d+H)?(\d+M)?(\d+S)?$|^P\d+D(T(?=\d)(\d+H)?(\d+M)?)?$")
ID_OK = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")
LOTE_OK = re.compile(r"^\d{4}-\d{2}$")
DATA_OK = re.compile(r"^\d{4}-\d{2}-\d{2}$")

REGIOES = {"palestina", "gaza", "levante", "egito", "iraque", "golfo", "iemen", "magreb"}
OCASIOES = {"dia-a-dia", "ramada", "eid", "colheita-oliva", "casamento", "sexta-familia",
            "cafe-da-manha", "festa", "inverno", "verao"}
STATUS = {"rascunho", "conferido", "publicado"}
UNIDADES = {"g", "ml", "un", "colher-sopa", "colher-cha", "xicara", "pitada", "a-gosto"}
OBRIG = ["id", "versao", "lote", "adicionada_em", "nome", "raiz", "regiao", "lugares",
         "recipeCuisine", "recipeCategory", "ocasioes", "dificuldade", "prepTime", "cookTime",
         "totalTime", "recipeYield", "dieta", "unesco", "recipeIngredient", "recipeInstructions",
         "palavras", "historia_md", "fontes", "licenca_texto", "status"]

erros = []


def err(onde, msg):
    erros.append(f"{onde}: {msg}")


def num(x):
    return isinstance(x, (int, float)) and not isinstance(x, bool)


def carregar(caminho):
    try:
        with open(caminho, encoding="utf-8") as f:
            return json.load(f)
    except Exception as e:  # JSON inválido ou arquivo ausente
        err(os.path.relpath(caminho, BASE), f"JSON inválido ou ilegível ({e})")
        return None


def validar_receita(r, lote_nome):
    rid = r.get("id", "?")
    w = f"{lote_nome}/{rid}"
    for c in OBRIG:
        if c not in r:
            err(w, f"campo obrigatório ausente: {c}")
    if not ID_OK.match(str(rid)):
        err(w, "id deve ser ascii minúsculo com hífen")
    if r.get("lote") != lote_nome:
        err(w, f"lote '{r.get('lote')}' difere do arquivo '{lote_nome}'")
    if not DATA_OK.match(str(r.get("adicionada_em", ""))):
        err(w, "adicionada_em deve ser AAAA-MM-DD")
    nome = r.get("nome") or {}
    for c in ("pt", "ar", "translit"):
        if not nome.get(c):
            err(w, f"nome.{c} vazio")
    if not ARABE.search(nome.get("ar", "")):
        err(w, "nome.ar sem letras árabes")
    raiz = r.get("raiz")
    if raiz is not None:
        if not ARABE.search(raiz.get("letras", "")):
            err(w, "raiz.letras sem letras árabes")
        if not isinstance(raiz.get("verificado"), bool):
            err(w, "raiz.verificado deve ser true/false")
    if r.get("regiao") not in REGIOES:
        err(w, f"regiao inválida: {r.get('regiao')}")
    for o in r.get("ocasioes", []):
        if o not in OCASIOES:
            err(w, f"ocasião inválida: {o}")
    if r.get("dificuldade") not in (1, 2, 3):
        err(w, "dificuldade deve ser 1, 2 ou 3")
    for c in ("prepTime", "cookTime", "totalTime"):
        if not ISO_DUR.match(str(r.get(c, ""))):
            err(w, f"{c} não é duração ISO 8601: {r.get(c)}")
    if not num((r.get("recipeYield") or {}).get("porcoes")):
        err(w, "recipeYield.porcoes deve ser número")
    for i, lg in enumerate(r.get("lugares", [])):
        if not lg.get("nome"):
            err(w, f"lugares[{i}] sem nome")
        for c in ("lat", "lng"):
            if lg.get(c) is not None and not num(lg.get(c)):
                err(w, f"lugares[{i}].{c} deve ser número ou null")
    ings = r.get("recipeIngredient", [])
    if len(ings) < 2:
        err(w, "menos de 2 ingredientes")
    for i, g in enumerate(ings):
        if not g.get("item"):
            err(w, f"ingrediente {i} sem item")
        u = g.get("unid")
        if u not in UNIDADES:
            err(w, f"ingrediente {i} ({g.get('item')}): unidade inválida {u}")
        q = g.get("qtd")
        if u == "a-gosto":
            if q is not None:
                err(w, f"ingrediente {i}: a-gosto exige qtd null")
        elif not num(q):
            err(w, f"ingrediente {i} ({g.get('item')}): qtd deve ser número")
        if g.get("ar") and not ARABE.search(g["ar"]):
            err(w, f"ingrediente {i}: campo ar sem letras árabes")
    passos = r.get("recipeInstructions", [])
    if not 5 <= len(passos) <= 12:
        err(w, f"{len(passos)} passos (precisa de 5 a 12)")
    for i, p in enumerate(passos, 1):
        if p.get("n") != i:
            err(w, f"passo {i} com numeração {p.get('n')}")
        if len(str(p.get("texto", "")).strip()) < 10:
            err(w, f"passo {i} sem texto")
        t = p.get("timer_s")
        if t is not None and (not isinstance(t, int) or t <= 0):
            err(w, f"passo {i}: timer_s deve ser inteiro positivo ou null")
    pal = r.get("palavras", [])
    if not 2 <= len(pal) <= 4:
        err(w, f"{len(pal)} palavras (precisa de 2 a 4)")
    for i, p in enumerate(pal):
        if not ARABE.search(p.get("ar", "")) or not p.get("translit") or not p.get("pt"):
            err(w, f"palavra {i} incompleta")
        a = p.get("audio")
        if a is not None:
            # a pasta audio/ fica na raiz do repo: um nível acima de cozinha/ ou dois de teste/cozinha/
            if not any(os.path.isfile(os.path.normpath(os.path.join(BASE, *[".."] * n, a))) for n in (1, 2)):
                err(w, f"palavra {i}: áudio inexistente {a}")
    h = r.get("historia_md", "")
    if len([x for x in h.split("\n\n") if x.strip()]) < 2:
        err(w, "historia_md precisa de pelo menos 2 parágrafos")
    fontes = r.get("fontes", [])
    if not fontes:
        err(w, "sem fontes")
    for i, f in enumerate(fontes):
        if not f.get("ref"):
            err(w, f"fonte {i} sem ref")
        if not str(f.get("url", "")).startswith("http"):
            err(w, f"fonte {i} sem url http(s)")
        if f.get("url") and not DATA_OK.match(str(f.get("acesso", ""))):
            err(w, f"fonte {i} sem data de acesso AAAA-MM-DD")
    if r.get("status") not in STATUS:
        err(w, f"status inválido: {r.get('status')}")
    u = r.get("unesco")
    if u is not None and (not isinstance(u.get("ano"), int) or not str(u.get("url", "")).startswith("http")):
        err(w, "unesco deve ter ano inteiro e url")


def main():
    indice = carregar(os.path.join(BASE, "indice.json"))
    pasta = os.path.join(BASE, "lotes")
    lotes = sorted(x for x in os.listdir(pasta) if x.endswith(".json")) if os.path.isdir(pasta) else []
    if not lotes:
        err("lotes", "nenhum lote encontrado")
    no_lote = {}
    for arq in lotes:
        nome = arq[:-5]
        if not LOTE_OK.match(nome):
            err(arq, "nome do arquivo deve ser AAAA-MM.json")
        d = carregar(os.path.join(pasta, arq))
        if d is None:
            continue
        if d.get("lote") != nome:
            err(arq, "campo lote difere do nome do arquivo")
        if not d.get("tema"):
            err(arq, "sem tema")
        for r in d.get("receitas", []):
            rid = r.get("id")
            if rid in no_lote:
                err(arq, f"id duplicado: {rid}")
            no_lote[rid] = r
            validar_receita(r, nome)
    if indice is not None:
        for c in ("versao", "ultimo_lote", "atualizado_em", "regioes", "receitas"):
            if c not in indice:
                err("indice", f"campo ausente: {c}")
        ids_reg = {x.get("id") for x in indice.get("regioes", [])}
        if ids_reg != REGIOES:
            err("indice", f"regioes devem ser exatamente {sorted(REGIOES)}")
        vistos = set()
        for e in indice.get("receitas", []):
            rid = e.get("id")
            if rid in vistos:
                err("indice", f"id duplicado: {rid}")
            vistos.add(rid)
            r = no_lote.get(rid)
            if r is None:
                err("indice", f"{rid} não existe em nenhum lote")
                continue
            for c in ("lote", "regiao", "dificuldade", "totalTime", "status"):
                if e.get(c) != r.get(c):
                    err("indice", f"{rid}: {c} difere do lote")
            if (e.get("nome") or {}) != r.get("nome"):
                err("indice", f"{rid}: nome difere do lote")
            if not isinstance(e.get("vegetariano"), bool):
                err("indice", f"{rid}: vegetariano deve ser bool")
        for rid in no_lote:
            if rid not in vistos:
                err("indice", f"{rid} está no lote mas não no índice")
        if indice.get("ultimo_lote") not in [x[:-5] for x in lotes]:
            err("indice", "ultimo_lote não corresponde a um arquivo")
    if erros:
        print(f"FALHOU: {len(erros)} erro(s)")
        for e in erros:
            print(" -", e)
        sys.exit(1)
    pub = sum(1 for r in no_lote.values() if r.get("status") == "publicado")
    print(f"OK: {len(no_lote)} receitas em {len(lotes)} lote(s); {pub} publicadas, {len(no_lote) - pub} não publicadas.")


if __name__ == "__main__":
    main()
