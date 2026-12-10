/* Français. Couvre tout le site public (accueil, navigation, pied de page, assistant, connexion).
   Les écrans internes de l'application non traduits ici retombent automatiquement sur l'anglais (voir index.jsx). */
export default {
  meta: { dir: 'ltr', lang: 'fr', name: 'Français', short: 'FR' },
  common: { demo: 'Démo simulée', getStarted: 'Commencer', login: 'Connexion', learnMore: 'En savoir plus', close: 'Fermer', skip: 'Aller au contenu' },
  loader: 'Préparation de votre espace de risque…',
  nav: { home: 'Accueil', features: 'Fonctionnalités', product: 'Capacités', intelligence: 'IA', pricing: 'Tarifs', faq: 'FAQ', contact: 'Contact', menu: 'Menu', pages: 'Pages' },
  hero: {
    badge: 'Un risque mieux maîtrisé. Un avenir plus solide.',
    title1: 'Partenaire Intelligent',
    title2: 'Pour une gestion intelligente\ndes risques financiers',
    text: 'Une plateforme intégrée pour analyser les risques,\net prendre des décisions financières plus efficaces.',
    cta1: 'Commencer',
    stats: [{ v: '+15', l: 'Types de risques' }, { v: '+50', l: 'Institutions partenaires' }, { v: '+98%', l: 'Précision des prévisions' }],
  },
  brand: {
    tagline: 'Pour une gestion intelligente\ndes risques financiers',
    slogan: 'Ensemble vers une gestion financière plus sûre'
  },
  auth: {
    toHome: 'Retour à l\'accueil',
    welcome: 'Bon retour', sub: 'Connectez-vous pour accéder à votre plateforme', email: 'Adresse e-mail', password: 'Mot de passe',
    remember: 'Se souvenir de moi', forgot: 'Mot de passe oublié ?', submit: 'Se connecter', or: 'ou', noAccount: "Vous n'avez pas de compte ?", create: 'Créer un nouveau compte',
    haveAccount: 'Vous avez déjà un compte ?', signIn: 'Se connecter', showPw: 'Afficher le mot de passe', hidePw: 'Masquer le mot de passe', social: 'Se connecter avec', demoSocial: "Cette option n'est pas activée dans la démo",
    quick: 'Connexion rapide (démo) :', name: 'Nom complet', confirm: 'Confirmer le mot de passe', code: 'Code', back: "Retour à l'accueil",
  },
  trusted: {
    title: "La confiance d'organisations tournées vers l'avenir", sub: "Marques fictives affichées à titre d'illustration.",
    prev: 'Précédent', next: 'Suivant', go: 'Afficher',
    stats: [
      { value: 15, suffix: '+', label: 'Types de risques', desc: 'Couverture complète des risques de marché, de crédit et opérationnels' },
      { value: 50, suffix: '+', label: 'Institutions partenaires', desc: 'Institutions financières et bancaires de tous les secteurs' },
      { value: 98, suffix: '%+', label: 'Précision des prévisions', desc: "Analyse et gestion des risques financiers grâce à l'intelligence artificielle" },
    ],
    chips: ['Scénarios de prévision', 'Tests de résistance', 'Risque de change', 'Risque de conformité', 'Risque opérationnel'],
  },
  stats: [
    { value: 24, suffix: '/7', label: 'Surveillance continue', desc: 'Suivi permanent de tous les indicateurs de risque' },
    { value: 15, suffix: '+', label: 'Types de risques', desc: 'Couverture complète des risques de marché, de crédit, de liquidité et opérationnels' },
    { value: 50, suffix: '+', label: 'Institutions partenaires', desc: "Des institutions financières qui s'appuient sur la plateforme au quotidien" },
    { value: 98, suffix: '%+', label: 'Précision des prévisions', desc: "Analyse des risques financiers grâce à l'intelligence artificielle" },
  ],
  cap: {
    kicker: 'Fonctionnalités de la plateforme',
    title: 'Une seule plateforme pour chaque couche du risque financier',
    text: 'De la première donnée au rapport du conseil : six modules connectés qui fonctionnent comme un seul système.',
    items: {
      analysis: { t: 'Analyse et évaluation des risques', d: 'Notez les risques de crédit, de marché et de liquidité avec des modèles d\'IA explicables et des facteurs clairs.' },
      register: { t: 'Registre des risques', d: 'Un registre vivant avec responsables, contrôles et statuts. Toujours prêt pour l\'audit.' },
      forecast: { t: 'Prévisions prédictives', d: 'Voyez où va l\'exposition grâce à des prévisions probabilistes, pas à des constats rétrospectifs.' },
      scenario: { t: 'Scénarios et tests de résistance', d: 'Simulez des chocs de taux, de change et de liquidité en quelques secondes et comparez les résultats.' },
      assistant: { t: 'Assistant IA des risques', d: 'Posez vos questions en langage naturel. Obtenez des réponses fondées sur vos propres données.' },
      reports: { t: 'Rapports avancés', d: 'Des rapports prêts pour le conseil en un clic, en arabe, en anglais et en français.' },
    },
  },
  product: {
    kicker: 'Plateforme intégrée',
    title: 'Une vision complète du risque financier de votre organisation',
    text: 'Des analyses précises, des enseignements approfondis et des outils avancés pour gérer chaque type de risque financier au même endroit.',
    checklist: ['Analyse des données financières', 'Évaluation et prévision des risques', 'Gestion du registre des risques', 'Simulation de scénarios', 'Rapports de direction avancés', 'Sécurité de haut niveau'],
    cta: 'En savoir plus', badgeValue: '+15%', badgeText: 'd\'amélioration de la performance',
  },
  intel: {
    kicker: 'Intelligence financière',
    title: 'Posez au marché une question difficile. Obtenez une réponse en quelques secondes.',
    text: 'Des modèles explicables, des signaux d\'alerte précoce et des tests de résistance qui répondent en langage clair, à partir de vos propres données de risque.',
    cta: 'Voir comment ça marche',
    features: [
      { t: 'Modèles explicables', d: 'Chaque score affiche ses facteurs.' },
      { t: 'Alertes précoces', d: 'Les signaux apparaissent avant que les limites ne cèdent.' },
      { t: 'Confidentialité par conception', d: 'Vos données n\'entraînent jamais de modèles partagés.' },
    ],
  },
  steps: {
    kicker: 'Comment ça marche',
    title: 'Des données brutes à une décision en confiance',
    items: [
      { t: 'Connectez vos données', d: 'Importez écritures, positions et flux de marché en quelques minutes. Vos données restent isolées et privées.' },
      { t: 'Analysez avec une IA explicable', d: 'Chaque score, prévision et test de résistance montre ses facteurs : chaque chiffre peut être défendu.' },
      { t: 'Décidez en confiance', d: 'Partagez des rapports prêts pour le conseil et agissez sur les alertes avant que les limites ne soient franchies.' },
    ],
  },
  cta: { title: 'Prêt à voir le risque autrement ?', text: 'Rejoignez les organisations qui anticipent le risque au lieu de le subir.', btn1: 'Commencer gratuitement', btn2: 'Parler à un conseiller' },
  photos: {
    skyline: 'Tours de bureaux en verre vues depuis la rue',
    desk: 'Un poste de trading avec ordinateur portable, écran et tablette affichant des graphiques de marché',
    sunlit: 'Le soleil perçant entre des gratte-ciel de verre',
    session: 'Deux collègues relisant des notes de risque manuscrites à un bureau',
    tablet: 'Un analyste pointant des chandeliers sur une tablette',
    board: 'Un intervenant présentant à une équipe dans une salle de réunion',
    meeting: 'Une équipe discutant de rapports financiers autour d\'une table',
  },
  testi: {
    kicker: 'Ce que disent les clients', title: 'Des équipes qui ont cessé de réagir pour commencer à anticiper',
    note: 'Témoignages fictifs à titre de démonstration.',
    items: [
      { q: 'Fin Risk AI a transformé notre façon de gérer le risque financier. Les enseignements sont remarquables.', n: 'Ahmed Al-Mansoori', r: 'Directeur financier, Global Finance Co.' },
      { q: 'Notre rapport de risque mensuel demandait une semaine. Il faut maintenant un après-midi, et il est plus clair.', n: 'Layla Haddad', r: 'Responsable des risques, Capital Trust' },
      { q: 'Les tests de résistance en quelques secondes ont changé la manière dont notre comité débat de la liquidité.', n: 'Omar Farouk', r: 'Trésorier, Future Bank' },
    ],
  },
  pricing: {
    kicker: 'Tarifs', title: 'Commencez gratuitement. Évoluez quand le risque évolue.', note: 'Tarifs de démonstration : aucun paiement n\'est traité dans cette interface.',
    monthly: 'Mensuel', yearly: 'Annuel', save: '-20 %', per: '/ mois', custom: 'Sur mesure', popular: 'Le plus choisi', choose: 'Choisir ce plan', contact: 'Parler aux ventes',
    plans: [
      { id: 'starter', name: 'Gratuit', price: 0, desc: 'Pour les petites équipes qui découvrent l\'analytique des risques.', feats: ['3 utilisateurs', 'Analyse de risque de base', '5 rapports / mois', 'Support par e-mail'] },
      { id: 'growth', name: 'Pro', price: 49, desc: 'Pour les équipes financières qui ont besoin de prévisions et d\'IA.', feats: ['15 utilisateurs', 'Prévisions prédictives', 'Rapports illimités', 'Assistant IA', 'Support prioritaire'] },
      { id: 'enterprise', name: 'Business', price: 99, desc: 'Pour les institutions aux exigences de gouvernance spécifiques.', feats: ['Utilisateurs illimités', 'Modèles d\'IA privés', 'Authentification unique', 'Responsable dédié', 'Support 24 h/24, 7 j/7'] },
    ],
    selected: 'Plan sélectionné (démo) :',
  },
  faq: {
    kicker: 'FAQ', title: 'Vos questions, nos réponses',
    items: [
      { q: 'Comment le score de risque est-il calculé ?', a: 'Le score combine probabilité de défaut, perte en cas de défaut, couverture de liquidité et sensibilité au marché grâce à des modèles explicables. Chaque score liste ses principaux facteurs.' },
      { q: 'La plateforme utilise-t-elle mes données pour entraîner des modèles d\'IA partagés ?', a: 'Non. Dans la vision du produit, les données des clients restent isolées et n\'entraînent jamais de modèles partagés.' },
      { q: 'Puis-je passer de l\'arabe à l\'anglais ou au français ?', a: 'Oui. Le site public bascule instantanément entre les trois langues, y compris le sens de lecture (de droite à gauche pour l\'arabe).' },
      { q: 'S\'agit-il d\'un vrai produit auquel je peux m\'inscrire ?', a: 'Il s\'agit d\'une démonstration d\'interface avec des données simulées. Il n\'y a ni serveur, ni authentification réelle, ni IA, ni paiement.' },
      { q: 'Quels risques Fin Risk AI couvre-t-il ?', a: 'Les risques de crédit, de marché, de liquidité et opérationnels, ainsi que l\'analyse de scénarios et les tests de résistance.' },
      { q: 'Comment les rapports sont-ils livrés ?', a: 'Les rapports sont générés dans l\'espace de travail et peuvent être exportés pour le conseil et les autorités de régulation.' },
    ],
  },
  footer: {
    tagline: 'La plateforme nouvelle génération de gestion du risque financier.',
    cols: {
      quick: { t: 'Liens rapides', l: ['Accueil', 'Plateforme', 'Tarifs', 'FAQ'] },
      solutions: { t: 'Solutions', l: ['Analyse des risques', 'Prévisions', 'Tests de résistance', 'Rapports'] },
      resources: { t: 'Ressources', l: ['Documentation', 'Blog', 'Support', 'Nous contacter'] },
    },
    news: { t: 'Restez informé', d: 'Recevez nos dernières analyses et nouveautés.', ph: 'Votre adresse e-mail', btn: 'S\'abonner', ok: 'Abonnement enregistré (stocké localement pour cette démo).' },
    rights: 'Tous droits réservés.', privacy: 'Politique de confidentialité', terms: 'Conditions d\'utilisation',
  },
  assistant: {
    title: 'Assistant IA', sub: 'Réponses simulées', open: 'Ouvrir l\'assistant', close: 'Fermer l\'assistant', ph: 'Interrogez vos risques…', send: 'Envoyer', ask: 'Demandez à l\'assistant IA', online: 'En ligne',
    hello: 'Bonjour 👋 Je suis l\'assistant de démonstration de Fin Risk AI. Posez-moi des questions sur le score de risque, les scénarios ou les rapports.',
    suggestions: ['Expliquer mon score de risque', 'Quels sont mes principaux risques ?', 'Proposer un plan d\'atténuation'],
    replies: {
      score: 'Votre score de risque global est de 28/100 (faible). Le risque de marché est le principal facteur, suivi de la liquidité.',
      top: 'Principaux risques : 1) risque de marché mondial (critique), 2) risque de liquidité (élevé), 3) risque opérationnel (moyen).',
      plan: 'Plan suggéré : diversifier le portefeuille, relever les réserves de liquidité de 10 % et revoir chaque semaine les limites d\'exposition.',
      fallback: 'Je suis un assistant simulé : je ne connais que quelques sujets — score de risque, principaux risques et plans d\'atténuation.',
    },
  },
  login: {
    title: 'Bon retour', sub: 'Connectez-vous à l\'espace de démonstration', email: 'E-mail', password: 'Mot de passe', btn: 'Se connecter', back: 'Retour à l\'accueil',
    notice: 'Connexion simulée : tous les identifiants fonctionnent. Rien n\'est envoyé à un serveur.',
    doneTitle: 'Vous êtes connecté (démo)', doneText: 'Le tableau de bord complet sort du périmètre de cette page d\'accueil.', logout: 'Se déconnecter',
  },
  notFound: { title: 'Page introuvable', text: 'La page que vous cherchez n\'existe pas.', back: 'Retour à l\'accueil' },
};
