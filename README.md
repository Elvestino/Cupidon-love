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

On prend `prénom 1` + `mot du choix` + `prénom 2` (sans accents, sans espaces).

1. **Ligne 1, les lettres.** On prend la première lettre pas encore vue, on compte toutes ses occurrences,
   on affiche le compte en dessous, puis on raye et on coche toutes ces occurrences.
   On passe à la lettre suivante, jusqu'à ce que tout soit rayé.
2. **Ligne 2, les comptes.** Les comptes deviennent une ligne de chiffres : `4 2 1 1 1 2 1 1 2 1`.
3. **Lignes suivantes.** On additionne le premier et le dernier chiffre, puis le deuxième et l'avant-dernier, etc.
   - une somme supérieure ou égale à 10 est séparée en deux chiffres (15 devient `1 5`) ;
   - si le nombre de chiffres est impair, le chiffre du milieu est reporté à la ligne suivante.
4. On recommence jusqu'à ce qu'il reste 2 chiffres : c'est le pourcentage.

## Choix « + »

« + » n'est pas une lettre, il est donc lu « plus » dans le calcul.
Pour changer ça, modifie `CHOICE_WORDS` en haut de `lib/love.ts`
(par exemple `"+": ""` pour ne rien ajouter entre les deux prénoms).


## Personnaliser

- Durée de l'intro : `DURATION` dans `components/Splash.tsx`.
- Vitesse de l'animation du calcul : `LETTER_DELAY` et `ROW_DELAY` dans `components/LoveResult.tsx`.
- Couleurs : variables `--rose-*`, `--wine-*` en haut de `app/globals.css`.
- Messages selon le pourcentage : `loveMessage` dans `lib/love.ts`.
