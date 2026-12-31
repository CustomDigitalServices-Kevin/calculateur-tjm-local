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
  year: "Remplir les jours de la semaine et les jours fériés français de",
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
  income: "Revenu visé par mois, avant impôt sur le revenu",
  currency: "Devise",
  contributions: "Taux de cotisations",
  basis: "Cotisations calculées sur",
  bases: { turnover: "Le chiffre d'affaires", income: "Le revenu visé" },
  basisShort: { turnover: "sur le chiffre d'affaires", income: "sur le revenu visé" },
  contributionsHint:
    "En micro-entreprise, les cotisations se calculent sur le chiffre d'affaires, qui est aussi plafonné. Pour une entreprise au réel ou une société, partez du revenu. Le taux dépend de votre statut et de l'année. Reprenez celui de votre organisme ou de votre comptable, l'outil n'en propose aucun d'officiel.",
  margin: "Marge de sécurité, en part du tarif",
  costs: "Frais professionnels",
  costsHint:
    "Saisissez chaque dépense une seule fois, et jamais les cotisations, déjà comptées par le taux.",
  costName: "Dépense",
  costAmount: "Montant",
  period: "Fréquence",
  periods: { month: "Par mois", year: "Par an" },
  add: "Ajouter une dépense",
  full: "Vous avez atteint la limite de {max} dépenses. Regroupez-en ou supprimez-en une pour continuer.",
  remove: "Supprimer {name}",
  line: "Dépense {n}",
  examples: {
    hardware: "Matériel",
    ai: "Abonnements IA",
    insurance: "Assurance",
    accounting: "Comptabilité",
  },
  repeated: "Dépense peut-être saisie deux fois : {names}. Le total compte chaque ligne.",
  result: "Votre tarif",
  threshold: "Seuil journalier",
  thresholdHint: "En dessous, le revenu visé n'est pas atteint.",
  target: "Tarif cible",
  targetHint: "Seuil et marge de sécurité, arrondi à l'unité supérieure.",
  yearlyCosts: "Frais par an",
  own: {
    heading: "Et avec votre propre tarif ?",
    hint: "Saisissez le TJM que vous pratiquez ou qu'un client vous propose. Le tableau suivant l'utilise aussi. Laissez vide pour garder le tarif cible.",
    rate: "TJM à essayer",
    above:
      "Si tous les jours facturables sont vendus, il vous reste {income} par mois. Le revenu visé de {goal} est atteint.",
    below:
      "Si tous les jours facturables sont vendus, il vous reste {income} par mois. Le revenu visé de {goal} n'est pas atteint.",
  },
  share: {
    heading: "Résumé",
    button: "Copier le résumé",
    title: "Tarif journalier freelance, hors taxes (estimation)",
    colon: " : ",
    own: "Revenu par mois avec un TJM de {rate}",
  },
  occupancy: "Et si toutes les journées ne sont pas vendues ?",
  occupancyHint:
    "Pour un tarif de {rate}. Le taux d'occupation est la part de vos jours facturables réellement vendue. Le revenu est ce qui vous reste, frais et cotisations payés ; la marge nette est ce que ce revenu ajoute au revenu visé sur l'année, ou ce qui lui manque.",
  columns: {
    occupancy: "Taux d'occupation",
    days: "Jours vendus",
    turnover: "Chiffre d'affaires",
    income: "Revenu par mois",
    margin: "Marge nette par an",
    verdict: "Revenu visé",
  },
  reached: "Atteint",
  missed: "Non atteint",
  failures: {
    noBillableDay:
      "Aucun jour facturable : les absences et le temps non vendu atteignent ou dépassent les jours de l'année. Réduisez-les pour calculer un tarif.",
    sharesTooHigh:
      "Les cotisations et la marge absorbent tout le chiffre d'affaires. Baissez l'un des deux taux.",
    marginTooHigh:
      "La marge de sécurité absorbe tout le tarif. Choisissez une marge inférieure à 100 %.",
    incomplete: "Corrigez les champs signalés pour calculer votre tarif.",
  },
  invalid: {
    days: "Saisissez un nombre de jours entre 0 et 366, avec une décimale au plus.",
    amount: "Saisissez un montant entre 0 et 10 000 000, avec deux décimales au plus.",
    percent: "Saisissez un pourcentage entre 0 et 100, avec deux décimales au plus.",
  },
};
