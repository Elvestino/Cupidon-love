# Cupidon

Le calculateur d'amour qui compte les lettres. Next.js (App Router) + TypeScript, sans autre dépendance.

## Lancer le projet

```bash
npm install
npm run dev
```

Puis ouvre http://localhost:3000. si c'est en local 

Pour une version de production : `npm run build` puis `npm start`.

## Comment ça calcule

On prend `prénom 1` + `aime` + `prénom 2` (sans accents, sans espaces).

1. **Ligne 1, les lettres.** On prend la première lettre pas encore vue, on compte toutes ses occurrences,
   on affiche le compte en dessous, puis on raye et on coche toutes ces occurrences.
   On passe à la lettre suivante, jusqu'à ce que tout soit rayé.
2. **Ligne 2, les comptes.** Les comptes deviennent une ligne de chiffres : `4 2 1 1 1 2 1 1 2 1`.
3. **Lignes suivantes.** On additionne le premier et le dernier chiffre, puis le deuxième et l'avant-dernier, etc.
   - une somme supérieure ou égale à 10 est séparée en deux chiffres (15 devient `1 5`) ;
   - si le nombre de chiffres est impair, le chiffre du milieu est reporté à la ligne suivante.
4. On recommence jusqu'à ce qu'il reste 2 chiffres : c'est le pourcentage.

## Personnaliser

- Durée de l'intro : `DURATION` dans `components/Splash.tsx`.
- Vitesse de l'animation du calcul : `LETTER_DELAY` et `ROW_DELAY` dans `components/LoveResult.tsx`.
- Couleurs : variables `--rose-*`, `--wine-*` en haut de `app/globals.css`.
- Messages selon le pourcentage : `loveMessage` dans `lib/love.ts`.

## Application installable (PWA)

Le site est installable sur mobile et ordinateur (`app/manifest.ts`, `public/sw.js`, icônes dans `public/icons`).
Sur Chrome, un bouton « Installer l'application » apparaît en bas de la page.

## Tableau de bord admin

- Page : `/admin` (non indexée). Elle affiche les visiteurs uniques, les visites et les installations.
- Les statistiques sont stockées dans Netlify Blobs (`lib/store.ts`). En local, elles restent en mémoire.
- Le mot de passe n'est **pas** dans le code : ajoute la variable d'environnement `ADMIN_PASSWORD`
  dans Netlify (Site configuration, Environment variables), puis redéploie.
- Pour tester en local, crée un fichier `.env.local` (déjà ignoré par git) contenant : `ADMIN_PASSWORD=ton_mot_de_passe`
- Aucune donnée personnelle : un identifiant aléatoire est gardé dans le navigateur du visiteur.
