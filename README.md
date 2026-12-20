# Ramadan : dates, horaires et calendrier de l'iftar

Site statique (HTML, CSS, JavaScript) : compte à rebours, horaires du Fajr et de l'iftar, calendrier `.ics` à télécharger.

## Mise en ligne (GitHub Pages)

1. Créez un dépôt `ramadan` sur le compte `drissou13` et poussez tous les fichiers de ce dossier.
2. Dans **Settings > Pages**, choisissez **Deploy from a branch**, branche `main`, dossier `/ (root)`.
3. Le site est disponible sur `https://drissou13.github.io/ramadan/`.

## Valider les dates quand elles sont annoncées

Le début du Ramadan est annoncé la veille au soir. Tant que rien n'est validé, le site affiche les dates calculées avec le badge « prévisionnelles ».

**Depuis GitHub (téléphone ou ordinateur) :**
1. Onglet **Actions**, puis **Valider les dates du Ramadan**, puis **Run workflow**.
2. Renseignez l'année hégirienne (1448), le premier jour de jeûne (AAAA-MM-JJ), 29 ou 30 jours, et la source.
3. Environ une minute plus tard, le site passe en « dates validées » : les pages déjà ouvertes se mettent à jour d'elles-mêmes (vérification toutes les 30 minutes).

**À la main :** modifiez `ramadan-dates.json` :

```json
{
  "1448": { "debut": "2027-02-09", "jours": 30, "source": "Grande Mosquée de Paris", "annonce": "2027-02-07" }
}
```

## Fichiers

- `index.html` : tout le site
- `ramadan-dates.json` : dates officielles (lu par le site)
- `.github/workflows/update-dates.yml` et `scripts/update-dates.mjs` : validation en quelques clics
- `.nojekyll` : évite le traitement Jekyll de GitHub Pages

## Horaires

API Aladhan (méthode UOIF), avec un calcul de secours. Les horaires peuvent différer de quelques minutes de ceux de votre mosquée.
