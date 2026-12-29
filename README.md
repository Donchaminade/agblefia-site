# AGBLEFIA — Site vitrine

Site vitrine de l'application mobile **AGBLEFIA**, l'application des agriculteurs au Togo : météo du champ, alertes, conseils agricoles, suivi des campagnes et conseiller multilingue (français, éwé, kabiyè).

Site en ligne : https://agblefia.vercel.app

## Pages

- `/` : accueil (présentation, fonctionnalités, météo en direct et conseil du jour, galerie photo, aperçu des écrans, comment ça marche, calendrier agricole du Togo, langues et démo audio du conseiller, cultures, FAQ, formulaire « Me prévenir à la sortie », téléchargement)
- `/confidentialite` : politique de confidentialité

## Stack

- Vite, React, TypeScript
- Tailwind CSS
- Framer Motion (animations d'apparition)
- React Router

## Développement

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

Le dossier `dist/` est déployé sur Vercel (framework Vite, sortie `dist`).

## Variables d'environnement

Le formulaire « Me prévenir à la sortie » enregistre les inscriptions dans la table `waitlist` d'un projet Supabase.
Deux variables sont nécessaires au build (configurées sur Vercel, jamais commitées) :

```
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

La table `waitlist` a la sécurité au niveau des lignes (RLS) activée : le rôle anonyme peut seulement insérer une ligne, jamais la lire.

## Crédits photos

- `semis-au-togo.webp` : « Activité de semi manuel au Togo 03 », Theophile-kk, Wikimedia Commons, CC BY-SA 4.0 — https://commons.wikimedia.org/wiki/File:Activit%C3%A9_de_semi_manuel_au_Togo_03.jpg
- `champs-agou-togo.webp` : « Champs Agou », Theophile-kk, Wikimedia Commons, CC BY-SA 4.0 — https://commons.wikimedia.org/wiki/File:Champs_Agou.jpg
- `champ-manioc-togo.webp` : « Un champ de Manioc 01 », Layéniba, Wikimedia Commons, CC BY-SA 4.0 — https://commons.wikimedia.org/wiki/File:Un_champ_de_Manioc_01.jpg
- `preparation-du-sol.webp` : Safari Consoler, Pexels — https://www.pexels.com/photo/farmers-flowing-the-soil-in-the-farm-field-11350430/
- `entretien-des-cultures.webp` : Zedou Njankouo, Pexels — https://www.pexels.com/photo/rural-farmers-tending-crops-in-african-field-31182328/
- `recolte-igname.webp` : Jessica Iroh, Pexels — https://www.pexels.com/photo/woman-harvesting-yams-in-rural-nigeria-31820028/
- `recolte-au-champ.webp` : LekePOV, Pexels — https://www.pexels.com/photo/african-woman-harvesting-in-lush-field-33892207/
- `agriculteur-champ-de-mais.webp` : 2xman Yef, Pexels — https://www.pexels.com/photo/african-farmer-sitting-in-a-cornfield-33993457/
- `champ-de-mais.webp` : Seun Adeniyi, Pexels — https://www.pexels.com/photo/a-man-walking-on-corn-field-14371701/
- `champ-coucher-soleil.webp`, `agricultrice-recolte.webp`, `agricultrice-panier.webp` : visuels de l'application AGBLEFIA.

## Données

- Météo : Open-Meteo (https://open-meteo.com/), données en direct.
- Calendrier agricole : FAO Crop Calendar (Togo), GEOGLAM Crop Monitor, fiches techniques ICAT et Ministère de l'Agriculture du Togo.
