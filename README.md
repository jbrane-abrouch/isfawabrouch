# Site d'Isfaw Abrouch — Guide de montagne

Site statique (HTML, CSS, JS) bilingue FR/EN, pensé pour le mobile, à publier sur **GitHub Pages**.

## 📁 Structure

```
site_isfaw/
├── index.html        Accueil
├── circuits.html     Circuits (filtres + fiche détaillée)
├── galerie.html      Galerie photos
├── a-propos.html     À propos
├── contact.html      Contact (formulaire → WhatsApp)
├── css/style.css     Design (couleurs, mobile, ordinateur)
├── js/
│   ├── config.js     ⭐ Tes infos : WhatsApp, Instagram, Facebook, photos de la galerie
│   ├── circuits.js   ⭐ Tes circuits (FR + EN)
│   ├── i18n.js       ⭐ Tous les textes du site (FR + EN)
│   └── main.js       Fonctionnement du site (pas besoin d'y toucher)
└── images/           Tes photos
```

## 📸 Ajouter tes photos

Mets tes photos (format `.jpg`) avec **exactement** ces noms :

| Fichier | Où il apparaît |
|---|---|
| `images/hero.jpg` | Grande photo de l'accueil (paysage horizontal) |
| `images/moi.jpg` | Ton portrait (page À propos, format vertical) |
| `images/regions/haut-atlas.jpg`, `mgoun.jpg`, `bouguemez.jpg`, `saghro.jpg`, `anti-atlas.jpg`, `desert.jpg` | Cartes « Mes régions » |
| `images/circuits/mgoun.jpg`, `bouguemez.jpg`, `traversee-mgoun.jpg`, `toubkal.jpg`, `saghro.jpg`, `anti-atlas.jpg`, `desert.jpg`, `vtt-dades.jpg` | Photos des circuits |
| `images/galerie/1.jpg` … `12.jpg` | Galerie (tu peux en mettre plus : ajoute les noms dans `js/config.js`) |

Tant qu'une photo manque, une illustration de montagne s'affiche à sa place.

> **Important :** réduis le poids des photos avant de les mettre (moins de 300 Ko chacune, largeur environ 1600 px).
> Site gratuit pour ça : https://squoosh.app

## ✏️ Modifier le contenu

- **Facebook** : colle ton lien dans `js/config.js` → `facebook: "https://facebook.com/..."`.
- **Circuits** : dans `js/circuits.js`, copie un bloc `{ ... }`, change l'`id`, les textes FR/EN et le programme jour par jour.
- **Textes** : dans `js/i18n.js` (partie `fr` puis la même clé dans `en`).
- **Relis bien la page À propos** (`apropos.p1`, `apropos.p2`…) et corrige-la pour qu'elle raconte ta vraie histoire.

## 👀 Voir le site sur ton ordinateur

Dans le dossier du site :

```powershell
python -m http.server 8080
```

Puis ouvre http://localhost:8080

## 🚀 Publier sur GitHub Pages (gratuit)

1. Crée un compte sur https://github.com, par exemple avec le nom d'utilisateur **`isfawabrouch`**.
2. Crée un nouveau dépôt (*New repository*) nommé **exactement** `isfawabrouch.github.io`, en **Public**.
3. Envoie les fichiers :
   - **Méthode simple** : dans le dépôt, clique sur *Add file → Upload files*, glisse tout le contenu du dossier `site_isfaw` (pas le dossier lui-même), puis *Commit changes*.
   - **Méthode Git** (dans PowerShell, dans le dossier du site) :
     ```powershell
     git init
     git add .
     git commit -m "Premier site"
     git branch -M main
     git remote add origin https://github.com/isfawabrouch/isfawabrouch.github.io.git
     git push -u origin main
     ```
4. Dans le dépôt : *Settings → Pages → Branch : `main` / `(root)` → Save*.
5. Après 1 à 2 minutes, ton site est en ligne : **https://isfawabrouch.github.io**

Pour une mise à jour, renvoie les fichiers modifiés de la même façon : le site se met à jour tout seul.

## 💡 Après la mise en ligne

- Mets le lien du site dans ta bio Instagram et sur ta page Facebook.
- Crée une fiche **Google Business Profile** (gratuit) pour apparaître sur Google Maps.
- Plus tard : un nom de domaine `isfawabrouch.com` (environ 10 €/an) peut pointer vers GitHub Pages.
