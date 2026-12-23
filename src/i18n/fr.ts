export const fr = {
  title: "Calculateur de TJM freelance",
  tagline:
    "Fixez votre tarif journalier à partir du revenu visé et des jours réellement facturables.",
  privacy:
    "Vos chiffres restent dans ce navigateur et disparaissent à la fermeture de l'onglet. Seule la langue de l'interface est mémorisée.",
  marks:
    "Outil indépendant de Custom Digital Services. Estimation hors taxes, sans valeur de conseil comptable, fiscal ou social.",
  days: "Jours facturables",
  daysHint: "Tout est en jours par an. Les valeurs affichées sont un exemple à remplacer.",
  calendar: {
    weekdays: "Jours du lundi au vendredi",
    holidays: "Jours fériés en semaine",
    leave: "Congés",
    training: "Formation et maladie",
    prospecting: "Prospection",
    admin: "Administration",
    idle: "Périodes sans mission",
  },
  billable: "Jours facturables par an",
  money: "Revenu et charges",
  income: "Revenu visé par mois, avant impôt sur le revenu (€)",
  contributions: "Taux de cotisations (%)",
  basis: "Cotisations calculées sur",
  bases: { turnover: "Le chiffre d'affaires", income: "Le revenu visé" },
  contributionsHint:
    "Le taux dépend de votre statut et de l'année. Reprenez celui de votre organisme ou de votre comptable, l'outil n'en propose aucun d'officiel.",
  margin: "Marge de sécurité (% du tarif)",
  costs: "Frais professionnels",
  costsHint:
    "Saisissez chaque dépense une seule fois, et jamais les cotisations, déjà comptées par le taux.",
  costName: "Dépense",
  costAmount: "Montant (€)",
  period: "Fréquence",
  periods: { month: "Par mois", year: "Par an" },
  add: "Ajouter une dépense",
  remove: "Supprimer {name}",
  line: "Dépense {n}",
  examples: {
    hardware: "Matériel",
    ai: "Abonnements IA",
    insurance: "Assurance",
    accounting: "Comptabilité",
  },
  repeated: "Dépense peut-être saisie deux fois : {names}. Le total compte chaque ligne.",
  result: "Votre tarif",
  threshold: "Seuil journalier",
  thresholdHint: "En dessous, le revenu visé n'est pas atteint.",
  target: "Tarif cible",
  targetHint: "Seuil et marge de sécurité, arrondi à l'euro supérieur.",
  yearlyCosts: "Frais par an",
  occupancy: "Et si toutes les journées ne sont pas vendues ?",
  occupancyHint:
    "Marge restante au tarif cible, une fois payés les frais, les cotisations et le revenu visé.",
  columns: {
    occupancy: "Taux d'occupation",
    days: "Jours vendus",
    turnover: "Chiffre d'affaires",
    margin: "Marge",
    verdict: "Revenu visé",
  },
  reached: "Atteint",
  missed: "Non atteint",
  failures: {
    noBillableDay:
      "Aucun jour facturable : les absences et le temps non vendu dépassent les jours de l'année. Réduisez-les pour calculer un tarif.",
    sharesTooHigh:
      "Les cotisations et la marge absorbent tout le chiffre d'affaires. Baissez l'un des deux taux.",
    incomplete: "Corrigez les champs signalés pour calculer votre tarif.",
  },
  invalid: {
    days: "Saisissez un nombre de jours entre 0 et 366, avec une décimale au plus.",
    amount: "Saisissez un montant entre 0 et 10 000 000, avec deux décimales au plus.",
    percent: "Saisissez un pourcentage entre 0 et 100, avec deux décimales au plus.",
  },
};
