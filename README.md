# Calculateur de TJM freelance

[English overview](#freelance-day-rate-calculator)

Fixez un tarif journalier à partir du revenu visé et des jours réellement facturables, dans votre
navigateur. Outil gratuit sous [licence MIT](LICENSE).

1. Retirez des jours de l'année les congés, la prospection, l'administration et les périodes sans mission. Les
   jours de la semaine et les jours fériés français sont remplis pour l'année en cours ou la suivante.
2. Indiquez le revenu visé, votre taux de cotisations et la marge de sécurité.
3. Listez vos frais, puis lisez le seuil, le tarif cible, et le revenu et la marge si toutes les journées ne sont
   pas vendues.
4. Essayez votre propre TJM pour voir le revenu mensuel qu'il laisse, et copiez le résumé.

### Calcul

- Jours facturables = jours de semaine moins toutes les absences et le temps non vendu.
- À payer = revenu visé + frais + cotisations. Chaque frais est compté une seule fois.
- Seuil = à payer / jours facturables, arrondi au centime supérieur. Si les cotisations portent sur le chiffre d'affaires, elles
  s'appliquent au tarif lui-même : seuil = (revenu + frais) / (1 - taux) / jours.
- Marge nette = revenu laissé moins revenu visé, sur l'année, cotisations payées. Dans le tableau, revenu et
  marge sont arrondis à l'unité inférieure.
- Tarif cible = tarif qui laisse la marge choisie, en pourcentage du tarif, arrondi à l'unité supérieure.
- Revenu laissé par un tarif = (chiffre d'affaires - frais) / (1 + taux), ou chiffre d'affaires x (1 - taux) -
  frais si les cotisations portent sur le chiffre d'affaires. Une perte ne paie pas de cotisations sur le revenu.

### Confidentialité

Rien ne quitte votre navigateur : la politique de sécurité de la page interdit les connexions réseau.
Seule la langue de l'interface est mémorisée. Fermer ou recharger l'onglet efface la saisie ;
le navigateur demande confirmation si vous avez modifié une valeur.

### Limites

- Estimation hors taxes, avant impôt sur le revenu, sans valeur de conseil comptable, fiscal ou social.
- Les valeurs de départ sont un exemple. Aucun taux officiel n'est proposé : il dépend du statut et de l'année.
- Jours fériés : ceux de la France métropolitaine, sans les deux jours propres à l'Alsace-Moselle.
- Changer de devise ne convertit pas les montants.
- Le plafond de chiffre d'affaires de la micro-entreprise n'est pas contrôlé.
- Un seul taux de cotisations : les tranches, plafonds et exonérations ne sont pas modélisés.
- Une dépense possiblement saisie deux fois est signalée d'après son nom, le total compte chaque ligne.

### Installation

Node.js 22.12 ou plus récent : `npm ci --ignore-scripts`, `npm run build`, puis `npm run serve:dist` et
`http://127.0.0.1:4185/outils/calculateur-tjm/app/`. Contrôles : `npm run verify` et `npm run test:e2e`.

## Freelance day rate calculator

Set a day rate from your target income and the days you can really bill, in your browser. Free,
[MIT license](LICENSE).

1. Take leave, prospecting, administration and periods without a contract off the year. Weekdays and French
   public holidays are filled in for the current or the next year.
2. Enter your target income, contribution rate and safety margin.
3. List your expenses, then read the threshold, the target rate, and the income and margin when some days are
   not sold.
4. Try your own day rate to see the monthly income it leaves, and copy the summary.

### Calculation

- Billable days = weekdays minus every absence and all unsold time.
- To pay = target income + expenses + contributions. Each expense counts once.
- Threshold = to pay / billable days, rounded up to the cent. When contributions are based on turnover they apply to the rate
  itself: threshold = (income + expenses) / (1 - rate) / days.
- Net margin = income left minus target income, over the year, contributions paid. In the table, income and
  margin are rounded down to a whole amount.
- Target rate = the rate that leaves the chosen margin, as a share of the rate, rounded up to a whole amount.
- Income left by a rate = (turnover - expenses) / (1 + rate), or turnover x (1 - rate) - expenses when
  contributions are based on turnover. A loss pays no contributions on income.

### Privacy

Nothing leaves your browser: the page's security policy forbids network connections. Only the interface
language is stored. Closing or reloading the tab clears your input; the browser asks for
confirmation once you have changed a value.

### Limits

- Estimate before VAT and income tax, not accounting, tax or social security advice.
- The starting values are an example. No official rate is suggested: it depends on your status and the year.
- Public holidays are those of mainland France, without the two days specific to Alsace-Moselle.
- Changing the currency does not convert the amounts.
- The turnover cap of the French micro-entreprise scheme is not checked.
- A single contribution rate: brackets, ceilings and exemptions are not modelled.
- An expense possibly entered twice is flagged by name, the total counts every line.

### Setup

Node.js 22.12 or later: `npm ci --ignore-scripts`, `npm run build`, then `npm run serve:dist` and
`http://127.0.0.1:4185/outils/calculateur-tjm/app/`. Checks: `npm run verify` and `npm run test:e2e`.

## À propos / About

Outil conçu et maintenu par [Kevin Tomas](https://www.custom-digital-services.com/?utm_source=github&utm_medium=readme&utm_campaign=calculateur-tjm-local), freelance Power
Platform et IA Microsoft (Custom Digital Services).

Built and maintained by Kevin Tomas, freelance Power Platform and Microsoft AI consultant (Custom Digital
Services).
