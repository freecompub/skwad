#!/usr/bin/env python3
"""Assemble les maquettes Skwad en pages HTML autonomes (CSS, polices, pictos inlinés)."""
import base64, pathlib, re

ROOT = pathlib.Path(__file__).parent
FONT_DIR = ROOT / "fonts"
SRC = ROOT / "src"
OUT = ROOT / "dist"
OUT.mkdir(exist_ok=True)

def b64(p):
    return base64.b64encode(p.read_bytes()).decode()

FONTS = f"""
@font-face {{ font-family: "Archivo"; font-style: normal; font-display: swap; font-weight: 100 900; font-stretch: 62% 125%;
  src: url(data:font/woff2;base64,{b64(FONT_DIR/'archivo-latin-standard-normal.woff2')}) format("woff2-variations"); }}
@font-face {{ font-family: "Red Hat Mono"; font-style: normal; font-display: swap; font-weight: 400;
  src: url(data:font/woff2;base64,{b64(FONT_DIR/'red-hat-mono-latin-400-normal.woff2')}) format("woff2"); }}
@font-face {{ font-family: "Red Hat Mono"; font-style: normal; font-display: swap; font-weight: 500;
  src: url(data:font/woff2;base64,{b64(FONT_DIR/'red-hat-mono-latin-500-normal.woff2')}) format("woff2"); }}
"""
CSS = (SRC / "skwad.css").read_text()
PICTOS = re.sub(r"<!--.*?-->", "", (SRC / "pictos.svg").read_text(), flags=re.S)
JS = (SRC / "skwad.js").read_text()

MARK = '<svg viewBox="0 0 32 32" aria-hidden="true"><circle class="m-h" cx="9.5" cy="9.5" r="5.5"/><rect class="m-a" x="17" y="4" width="11" height="11"/><rect class="m-a" x="4" y="19" width="24" height="9"/></svg>'

NAV = [
    ("index", "p-human", "Décisions", 3),
    ("intentions", "p-flag", "Intentions", None),
    ("flotte", "p-agent", "Flotte", None),
    ("usine", "p-factory", "Usine", None),
    ("indicateurs", "p-bars", "Indicateurs", None),
    ("equipe", "p-team", "Équipe", None),
]
HREF = {"index": "index.html", "intentions": "intention.html", "flotte": "flotte.html"}

def pic(i, cls="pic"):
    return f'<svg class="{cls}" aria-hidden="true"><use href="#{i}"/></svg>'

def shell(title, active, crumbs, body):
    nav = []
    for key, icon, label, count in NAV:
        cur = ' aria-current="page"' if key == active else ""
        c = f'<span class="count" aria-label="{count} en attente">{count}</span>' if count else ""
        nav.append(f'<li><a href="{HREF.get(key, "#")}"{cur}>{pic(icon)}<span>{label}</span>{c}</a></li>')
    cr = f' {pic("p-chev")} '.join(crumbs)
    return f"""<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · Skwad</title>
<script>(function(){{var t;try{{t=localStorage.getItem("skwad-theme")}}catch(e){{}}if(!t)t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.setAttribute("data-theme",t)}})();</script>
<style>{FONTS}{CSS}</style>
</head>
<body>
{PICTOS}
<div class="shell">
  <aside class="rail" aria-label="Navigation principale">
    <a class="brand" href="index.html">{MARK}<b>Skwad</b></a>
    <div class="team"><small>Équipe</small><strong>Paiements</strong></div>
    <nav><ul class="nav">{''.join(nav)}</ul></nav>
    <div class="rail-foot"><span class="avatar" aria-hidden="true">CM</span><span>Claire Moreau<small>Porteuse d'intention</small></span></div>
  </aside>
  <div class="work">
    <div class="topline">
      <nav class="crumbs" aria-label="Fil d'Ariane">{cr}</nav>
      <span class="fictive">Données fictives</span>
      <button class="theme-toggle" type="button" aria-pressed="false">{pic("p-theme")}<span>Thème sombre</span></button>
      <label class="search">{pic("p-review")}<span class="sr">Rechercher</span><input type="search" placeholder="Intention, exécution, révision…"><kbd>/</kbd></label>
    </div>
    <main class="page" id="main">
{body}
    </main>
  </div>
</div>
<script>{JS}</script>
</body>
</html>
"""

PAGES = {
    "index": ("Décisions", "index", ['<a href="index.html">Paiements</a>', "<span>Décisions</span>"]),
    "intention": ("INT-142 Export CSV des remboursements", "intentions",
                  ['<a href="index.html">Paiements</a>', '<a href="#">api-remboursements</a>', "<span>INT-142</span>"]),
    "execution": ("EXE-388", "flotte",
                  ['<a href="flotte.html">Flotte</a>', '<a href="#">api-remboursements</a>', "<span>Exécution EXE-388</span>"]),
    "flotte": ("Flotte", "flotte", ['<a href="index.html">Paiements</a>', "<span>Flotte</span>"]),
    "livraison": ("Livraison INT-139", "index",
                  ['<a href="index.html">Paiements</a>', '<a href="#">portail-adherent</a>', '<a href="#">INT-139</a>', "<span>Livraison</span>"]),
}

for name, (title, active, crumbs) in PAGES.items():
    body = (SRC / f"{name}.html").read_text()
    body = re.sub(r"\{\{(p-[a-z]+)\}\}", lambda m: pic(m.group(1)), body)
    # typographie française : espace insécable avant ; : ? ! » et après «
    parts = re.split(r"(<[^>]+>)", body)
    for i, t in enumerate(parts):
        if not t.startswith("<"):
            t = re.sub(r" ([;:?!»])", "\u202f\\1", t)
            t = re.sub(r"« ", "«\u202f", t)
            parts[i] = t
    body = "".join(parts)
    (OUT / f"{name}.html").write_text(shell(title, active, crumbs, body))
    print("built", name)
