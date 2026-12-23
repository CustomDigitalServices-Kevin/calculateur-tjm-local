# Calculateur de TJM freelance

[English overview](#freelance-day-rate-calculator)

Fixez un tarif journalier à partir du revenu visé et des jours réellement facturables, dans votre
navigateur. Outil gratuit sous [licence MIT](LICENSE).

1. Retirez des jours de l'année les congés, la prospection, l'administration et les périodes sans mission.
2. Indiquez le revenu visé, votre taux de cotisations et la marge de sécurité.
3. Listez vos frais, puis lisez le seuil, le tarif cible et la marge si toutes les journées ne sont pas vendues.

### Calcul

- Jours facturables = jours de semaine moins toutes les absences et le temps non vendu.
- À payer = revenu visé + frais + cotisations. Chaque frais est compté une seule fois.
- Seuil = à payer / jours facturables. Si les cotisations portent sur le chiffre d'affaires, elles
  s'appliquent au tarif lui-même : seuil = (revenu + frais) / (1 - taux) / jours.
- Tarif cible = tarif qui laisse la marge choisie, en pourcentage du tarif, arrondi à l'euro supérieur.

### Confidentialité

Rien ne quitte votre navigateur : la politique de sécurité de la page interdit les connexions réseau.
Seule la langue de l'interface est mémorisée. Fermer ou recharger l'onglet efface la saisie.

### Limites

- Estimation hors taxes, avant impôt sur le revenu, sans valeur de conseil comptable, fiscal ou social.
- Les valeurs de départ sont un exemple. Aucun taux officiel n'est proposé : il dépend du statut et de l'année.
- Un seul taux de cotisations : les tranches, plafonds et exonérations ne sont pas modélisés.
- Une dépense possiblement saisie deux fois est signalée d'après son nom, le total compte chaque ligne.

### Installation

Node.js 22.12 ou plus récent : `npm ci --ignore-scripts`, `npm run build`, puis `npm run serve:dist` et
`http://127.0.0.1:4185/outils/calculateur-tjm/app/`. Contrôles : `npm run verify` et `npm run test:e2e`.

## Freelance day rate calculator

Set a day rate from your target income and the days you can really bill, in your browser. Free,
[MIT license](LICENSE).

1. Take leave, prospecting, administration and periods without a contract off the year.
2. Enter your target income, contribution rate and safety margin.
3. List your expenses, then read the threshold, the target rate and the margin when some days are not sold.

### Calculation

- Billable days = weekdays minus every absence and all unsold time.
- To pay = target income + expenses + contributions. Each expense counts once.
- Threshold = to pay / billable days. When contributions are based on turnover they apply to the rate
  itself: threshold = (income + expenses) / (1 - rate) / days.
- Target rate = the rate that leaves the chosen margin, as a share of the rate, rounded up to the next euro.

### Privacy

Nothing leaves your browser: the page's security policy forbids network connections. Only the interface
language is stored. Closing or reloading the tab clears your input.

### Limits

- Estimate before VAT and income tax, not accounting, tax or social security advice.
- The starting values are an example. No official rate is suggested: it depends on your status and the year.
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
