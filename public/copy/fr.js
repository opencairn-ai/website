window.CAIRN_COPY = window.CAIRN_COPY || {};
window.CAIRN_COPY.fr = {
  meta: {
    title: "OpenCairn : l’architecture de la pile d’IA souveraine à code source ouvert",
    pageTitle: "OpenCairn : {page}",
    description: "Une architecture ouverte pour exécuter des modèles et des agents d’IA sur une infrastructure que votre organisation contrôle. Les composants respectent des contrats d’interface clairs, si bien que vous ne dépendez d’aucun projet ni d’aucun fournisseur. Une collaboration de recherche Mozilla × Mila.",
  },

  nav: {
    label: "Pages",
    menu: "Menu",
    hello: "Hello World",
    stack: "La stack",
    recipes: "Recettes de modèle",
    roadmap: "Feuille de route",
  },

  header: {
    languageLabel: "Langue",
    themeToDark: "Passer au thème sombre",
    themeToLight: "Passer au thème clair",
    contact: "Faites-nous signe",
    contactUrl: "mailto:bonjourhi@opencairn.ai",
    github: "Contribuez sur GitHub",
    githubUrl: "https://github.com/opencairn-ai/opencairn-stack",
  },

  intro: {
    goal: "Notre objectif est de définir des contrats d’interface clairs entre chaque couche et composant de la pile afin que vous puissiez :",
    points: [
      {
        title: "Connecter les composants d’une couche à l’autre",
        text: "Un composant qui respecte les contrats se connecte au reste de la pile avec un minimum de code d’intégration sur mesure.",
      },
      {
        title: "Remplacer un composant",
        text: "Utilisez un autre composant qui réussit les mêmes tests de contrat. Vous ne dépendez d’aucun projet ni d’aucun fournisseur.",
      },
      {
        title: "Partir de composants par défaut testés",
        text: "Dans chaque couche, notre implémentation de référence utilise les composants à code source ouvert qui obtiennent les meilleurs résultats aux tests de contrat.",
      },
    ],
  },

  hello: {
    title: {
      line: "Découvrez la pile d’IA souveraine",
      mark: "à code source ouvert",
    },
    lead: "Les modèles ne sont pas le problème. Les déployer et les exploiter, si.",

    what: {
      title: "OpenCairn est une pile d’IA à code source ouvert que votre organisation déploie et exploite sur une infrastructure qu’elle contrôle",
      stack: "Explorez la stack",
    },

    principles: [
      {
        tag: "Transparence",
        name: "Des composants ouverts testés",
        text: "Nous testons des projets à code source ouvert par rapport à chaque contrat. Notre implémentation de référence utilise le meilleur pour chaque couche.",
      },
      {
        tag: "Portabilité",
        name: "Remplaçable par contrat",
        text: "Tout ce qui respecte le même contrat peut le remplacer. Le reste de la pile ne change pas.",
      },
      {
        tag: "Souveraineté",
        name: "Vos équipes gardent leurs outils",
        text: "Vos équipes gardent les assistants de conversation et les agents de programmation qu’elles utilisent aujourd’hui. Elles les relient à un seul point d’entrée, sur les ressources de calcul de votre organisation.",
      },
      {
        tag: "Philosophie",
        name: "Assembler, pas créer",
        text: "Nous écrivons le code qui relie les composants, pas de nouveaux composants. Là où aucun composant à code source ouvert ne convient, nous publions une spécification.",
      },
    ],

    carousel: {
      label: "Notre approche pour bâtir OpenCairn",
      position: "{index} sur {count} : {name}",
    },

    pictures: {
      tests: {
        components: "Composants à code source ouvert",
        tests: "Tests",
        componentA: "Composant A",
        componentB: "Composant B",
        componentC: "Composant C",
        selected: "Sélectionné",
      },
      contract: {
        interface: "Contrat",
        contractWord: "d’interface",
        passed: "Tests de contrat réussis",
      },
      tools: {
        chat: "Assistant de conversation",
        coding: "Agent de programmation",
        applications: "Vos applications",
        api: "Un seul point d’entrée",
        cairn: "OpenCairn",
        where: "Sur votre infrastructure",
        local: "Calcul local",
        localDetail: "Vos GPU",
        remote: "Calcul distant",
        remoteDetail: "Nuage, API hébergées",
        compute: "Calcul pour les modèles d’IA",
      },
      skeleton: {
        component: "Composant à code source ouvert",
        code: "Code de liaison",
        specification: "Spécification de composant",
      },
    },
  },

  diagram: {
    title: "Une architecture de référence pour l’IA auto-hébergée",
    label: "Architecture de la pile d’inférence d’IA à code source ouvert",
    heading: "La stack OpenCairn, couche par couche, composant par composant",
    hint: "Sélectionnez une case pour voir son rôle.",
    sheet: {
      components: "Composants",
      layer: "Fait partie de la couche",
      alsoInLayerOne: "Autre composant de cette couche",
      alsoInLayer: "Autres composants de cette couche",
      appliesTo: "S’applique à",
      allLayers: "Toutes les couches",
      title: "Fiche explicative",
      close: "Fermer la fiche",
    },
    crossLabel: "S’applique à toutes les couches",
    kinds: {
      boundary: "Frontière",
      layer: "Couche",
      crossCutting: "Couche transversale",
      component: "Composant",
      endpoint: "Point de terminaison",
    },
  },

  stack: {
    local: {
      name: "Côté client",
      tooltip: "Au-dessus de la ligne : vos applications. Elles ne font pas partie de la pile. Elles se connectent à la pile par son point de terminaison d’API. Elles peuvent s’exécuter sur les appareils des utilisateurs, dans vos produits ou dans le nuage.",
    },
    server: {
      name: "Côté serveur",
      tooltip: "Sous la ligne : la pile. Elle s’exécute sur une infrastructure que votre organisation contrôle : en interne, chez un partenaire ou chez un fournisseur de calcul.",
    },
    localApi: {
      name: "Point de terminaison d’API",
      tooltip: "Le point où les clients se connectent à la pile.",
    },

    application: {
      name: "Apportez votre application",
      tooltip: "Les applications ne font pas partie de la pile. Les équipes conservent leurs assistants et leurs agents actuels, ou créent les leurs avec un SDK. Ils se connectent à la pile par son point de terminaison d’API.",
    },

    persistence: {
      name: "Persistance",
      tooltip: "Enregistre les documents de votre organisation pour la recherche, et la mémoire à long terme de vos agents.",
      semanticSearch: {
        name: "Système de recherche sémantique",
        tooltip: "Ingère et indexe vos documents. Il trouve le contenu pertinent par le sens et par mot-clé, pour que les modèles répondent à partir de vos documents.",
      },
      agentMemory: {
        name: "Système de mémoire des agents",
        tooltip: "Une mémoire centrale pour les agents. Elle conserve ce qu’un utilisateur ou une équipe a appris, décidé ou préfère, d’une session et d’un appareil à l’autre.",
      },
    },

    agentRuntime: {
      name: "Exécution des agents",
      tooltip: "Des environnements isolés qui exécutent le code et les outils des agents.",
      localToolServer: {
        name: "Serveur d’outils local",
        tooltip: "Exécute des outils à côté de l’agent, dans l’environnement d’exécution : par exemple un moteur d’exécution local ou un navigateur Web.",
      },
      sandbox: {
        name: "Bac à sable",
        tooltip: "Un environnement isolé où les agents exécutent du code et des commandes système pour accomplir leurs tâches.",
      },
    },

    modelAccess: {
      name: "Accès aux modèles",
      tooltip: "Relie les applications et les agents aux modèles : une passerelle devant les serveurs de modèles.",
      modelGateway: {
        name: "Passerelle de modèles",
        tooltip: "Le point d’entrée unique vers tous les modèles. Il oriente les requêtes, met les réponses en cache, applique les quotas et offre une seule API pour tous les fournisseurs de modèles.",
      },
      modelServer: {
        name: "Serveur de modèles",
        tooltip: "Exécute les modèles sur votre matériel avec un moteur d’inférence, et les sert par une API standard.",
      },
    },

    toolAccess: {
      name: "Accès aux outils",
      tooltip: "Relie les agents aux outils : une passerelle devant les serveurs d’outils.",
      toolGateway: {
        name: "Passerelle d’outils",
        tooltip: "Le point d’entrée unique vers tous les outils. Il regroupe les serveurs d’outils dans un seul catalogue, contrôle qui peut utiliser chaque outil, injecte les identifiants, et démarre ou arrête les serveurs d’outils au besoin.",
      },
      toolServer: {
        name: "Serveur d’outils",
        tooltip: "Héberge les outils que les agents appellent à distance : par exemple des connecteurs vers vos API et vos données, ou la recherche Web.",
      },
    },

    registry: {
      name: "Registre",
      tooltip: "Le catalogue des compétences, invites, modèles et outils approuvés. La pile l’utilise au déploiement et au début de chaque session.",
      skillRegistry: {
        name: "Registre de compétences",
        tooltip: "Des compétences versionnées : des ensembles d’instructions et de ressources qui indiquent aux agents comment réaliser des tâches précises.",
      },
      promptRegistry: {
        name: "Registre d’invites",
        tooltip: "Des invites et des instructions système versionnées et approuvées, partagées entre les équipes.",
      },
      modelRegistry: {
        name: "Registre de modèles",
        tooltip: "Les modèles approuvés, avec leurs versions, leurs sources et leurs réglages de service pour votre matériel.",
      },
      toolRegistry: {
        name: "Registre d’outils",
        tooltip: "Les serveurs d’outils approuvés que les agents peuvent trouver et utiliser.",
      },
    },

    security: {
      name: "Sécurité",
      tooltip: "S’applique à toutes les couches. Elle contrôle les accès, vérifie les données qui entrent dans les composants et en sortent, et s’assure que les artefacts des registres sont sûrs.",
      iam: {
        name: "Gestion des identités et des accès",
        tooltip: "Vérifie l’identité des utilisateurs et des agents, et contrôle ce à quoi chacun peut accéder.",
      },
      guardrails: {
        name: "Garde-fous",
        tooltip: "Vérifient les entrées et les sorties des modèles et des agents selon vos politiques. Ils bloquent, caviardent ou signalent le contenu qui enfreint une politique.",
      },
      registryScanners: {
        name: "Analyseurs de registres",
        tooltip: "Analysent les modèles, compétences, invites et outils avant leur entrée dans un registre, pour trouver les artefacts altérés ou vulnérables.",
      },
    },

    observability: {
      name: "Observabilité",
      tooltip: "S’applique à toutes les couches. Elle montre ce que fait la pile, ce qu’elle coûte et comment les agents obtiennent leurs résultats.",
      telemetry: {
        name: "Collecte de télémétrie",
        tooltip: "Collecte en un seul endroit les journaux, les mesures et les traces de tous les composants.",
      },
      costUsage: {
        name: "Analyse des coûts et de l’utilisation",
        tooltip: "Montre l’utilisation des jetons et les coûts par équipe, par modèle et par application, pour planifier la capacité et les budgets.",
      },
      agentTracing: {
        name: "Traçage des agents",
        tooltip: "Enregistre chaque étape de l’exécution d’un agent : chaque appel de modèle, chaque appel d’outil et chaque décision.",
      },
    },

    controlPlane: {
      name: "Plan de contrôle",
      tooltip: "S’applique à toutes les couches. Les opérateurs l’utilisent pour installer, configurer, encadrer et maintenir la pile.",
      adminConsole: {
        name: "Console d’administration",
        tooltip: "L’interface que les opérateurs utilisent pour exploiter la pile chaque jour.",
      },
      deployment: {
        name: "Déploiement et cycle de vie",
        tooltip: "Installe et met à niveau la pile, et gère sa configuration et le cycle de vie des modèles.",
      },
      policyTenancy: {
        name: "Politiques et locataires",
        tooltip: "Fixe les paramètres par défaut de toute l’organisation et isole les équipes ou les locataires. Chacun obtient ses propres modèles, outils, limites et frontières de données.",
      },
      magicModel: {
        name: "Sélecteur matériel-modèle",
        tooltip: "Sélectionne automatiquement le meilleur modèle pour votre matériel, vos cas d’utilisation et vos charges de travail, et ajuste la configuration de service pour la vitesse.",
      },
    },
  },

  recipes: {
    title: "Recettes de référence pour les modèles locaux",
    lead: "Une recette contient la configuration pour servir un modèle. Elle utilise un serveur de modèles et s’exécute sur un type de matériel.",
    limit: "Pour l’instant, les recettes visent seulement les installations sur un seul nœud.",
    heading: "Trouvez une recette pour votre matériel",
    hint: "Sélectionnez une recette pour voir ses fichiers.",
    listLabel: "Recettes",
    loading: "Chargement des recettes depuis le dépôt de la pile.",
    failed: "Cette page n’a pas pu lire les recettes dans le dépôt de la pile. Vérifiez votre connexion, puis réessayez.",
    retry: "Réessayer",
    source: {
      before: "Les fichiers des recettes proviennent du",
      repo: "dépôt opencairn-stack",
    },
    filters: {
      label: "Filtres",
      hardware: "Matériel",
      all: "Tous",
      name: "{name}\u00a0:",
      model: "Modèle",
      modelPlaceholder: "Nom du modèle",
    },
    columns: {
      model: "Modèle",
      hardware: "Matériel",
      server: "Serveur de modèles",
      context: "Contexte",
      contextDefault: "Défaut",
      tools: "Appel d’outils",
      reasoning: "Raisonnement",
    },
    columnsShort: {
      server: "Serveur",
      tools: "Outils",
      reasoning: "Raison.",
    },
    hardwareNames: {
      "cpu-any": "CPU",
      "nvidia-any": "NVIDIA GPU",
      "nvidia-dgxa100": "DGX A100",
      "nvidia-gb10": "GB10",
      "nvidia-rtx6000": "RTX 6000",
    },
    serverNames: {
      sglang: "SGLang",
      vllm: "vLLM",
    },
    facts: {
      image: "Image du serveur",
      context: "{count} jetons",
      contextDefault: "Valeur par défaut du serveur de modèles",
      model: "Modèle",
      publisher: "Éditeur",
      yes: "Oui",
      no: "Non",
    },
    where: "{server} sur {hardware}",
    empty: "Aucune recette ne correspond à ces filtres. Retirez un filtre pour voir plus de recettes.",
    noSelection: "Sélectionnez une recette pour voir sa configuration.",
    tips: {
      kinds: {
        fact: "Configuration",
      },
      tags: {
        context: "La longueur maximale d’une requête, en jetons : l’entrée plus la réponse.",
        tools: "Le serveur de modèles renvoie les appels d’outils dans un format structuré. Les outils de programmation et les agents s’en servent.",
        reasoning: "Le serveur de modèles renvoie le raisonnement du modèle à part de sa réponse.",
      },
    },
    sheet: {
      label: "Recette sélectionnée",
      title: "Fiche de configuration",
      kind: "Recette",
      close: "Fermer la fiche",
      files: "Fichiers de la recette",
      filesLoading: "Ouverture de ce fichier.",
      filesFailed: "Cette page n’a pas pu ouvrir ce fichier. Utilisez le lien GitHub ci-dessus.",
      filesNone: "Cette recette n’a aucun fichier.",
      copy: "Copier",
      copied: "Copié",
      copyFailed: "Échec de la copie",
      modelCard: "Fiche du modèle",
      github: "Ouvrir la recette sur GitHub",
      use: {
        title: "Utiliser cette recette",
        clone: "Copiez le dépôt de la pile sur votre machine.",
        setup: "Lancez le script d’installation. Il demande vos choix et les enregistre dans le fichier .env.",
        select: "Définissez ces valeurs dans le fichier .env, ou lancez ./model-selection.sh et sélectionnez-les.",
        start: "Démarrez la pile.",
      },
    },
  },

  roadmap: {
    title: "La feuille de route de la pile",
    lead: "Ce sur quoi nous travaillons maintenant, ce qui vient ensuite, et où va la pile après.",
    heading: "Suivez le travail sur la stack OpenCairn",
    hint: "Sélectionnez une couche pour la voir sur la page de la pile.",
    listLabel: "Les éléments de la feuille de route",
    feedback: "Dites-nous ce qui manque",
    filters: {
      label: "Filtres",
      workstream: "Chantier",
      when: "Quand",
      all: "Tous",
      name: "{name}\u00a0:",
    },
    columns: {
      item: "Élément",
      workstream: "Chantier",
      layer: "Couche",
    },
    empty: "Aucun élément à ce moment.",
    times: {
      now: { name: "Maintenant" },
      next: { name: "Ensuite" },
      later: { name: "Plus tard" },
    },
    layerLink: "Voir {layer} sur la page de la pile",
    workstreams: {
      deploy: {
        name: "Déploiement",
        text: "Installer et exploiter la pile.",
        now: [
          { title: "Déploiement sur un seul nœud", text: "Installer la pile sur une machine avec les scripts de configuration.", layer: "controlPlane.deployment" },
        ],
        next: [
          { title: "Composants multinœuds", text: "Répartir les composants de la pile sur plusieurs machines avec Docker.", layer: "controlPlane.deployment" },
          { title: "Service de modèles multinœud", text: "Déployer plusieurs serveurs de modèles sur plusieurs machines avec Docker.", layer: "controlPlane.deployment" },
        ],
        later: [
          { title: "Kubernetes", text: "Déployer la pile sur une grappe Kubernetes." },
          { title: "Outils de déploiement", text: "Installer, mettre à jour et provisionner la pile avec Ansible et Terraform." },
          { title: "Modèles distribués", text: "Répartir un grand modèle sur plusieurs machines.", layer: "modelAccess" },
        ],
      },
      features: {
        name: "Nouvelles fonctionnalités",
        text: "Nouvelles couches et nouveaux composants.",
        now: [
          { title: "Passerelle de modèles", text: "Joindre tous les modèles par une seule API, avec des clés et des quotas.", layer: "modelAccess.modelGateway" },
          { title: "Recettes de départ", text: "Servir un modèle sur votre matériel avec une configuration prête à l’emploi.", layer: "modelAccess.modelServer" },
          { title: "Sécurité de base des accès et du réseau", text: "Se connecter par authentification unique, isoler le trafic des conteneurs et servir en HTTPS.", layer: "security" },
          { title: "Console des opérateurs", text: "Surveiller et exploiter la pile depuis des tableaux de bord Grafana.", layer: "controlPlane.adminConsole" },
        ],
        next: [
          { title: "Traçage des agents", text: "Suivre chaque requête d’agent à travers la pile.", layer: "observability.agentTracing" },
          { title: "Registre de modèles", text: "Trouver et gérer les modèles que votre pile peut servir.", layer: "registry.modelRegistry" },
        ],
        later: [
          { title: "Serveur d’outils", text: "Permettre aux agents d’appeler vos API, vos données et la recherche web.", layer: "toolAccess.toolServer" },
          { title: "Passerelle d’outils", text: "Joindre tous les outils par un seul catalogue, et contrôler qui utilise chacun.", layer: "toolAccess.toolGateway" },
          { title: "Garde-fous", text: "Vérifier les entrées et sorties des modèles selon vos politiques.", layer: "security" },
        ],
      },
      improvements: {
        name: "Améliorations",
        text: "De meilleurs résultats avec ce qui existe.",
        now: [
          { title: "Guide de contribution", text: "Contribuer à la pile en suivant CONTRIBUTING.md." },
        ],
        next: [
          { title: "Plus de recettes", text: "Servir plus de modèles sur plus de matériel.", layer: "modelAccess.modelServer" },
        ],
        later: [],
      },
    },
  },

  footer: {
    collaboration: "Une collaboration de recherche entre {mozilla} et {mila}",
    a: "Une",
    role: "collaboration de recherche",
    report: "Signalez une vulnérabilité",
    reportUrl: "mailto:security@opencairn.ai?subject=Signalement%20de%20vuln%C3%A9rabilit%C3%A9",
    mozilla: { name: "Mozilla", url: "https://www.mozilla.org/fr/" },
    mila: { name: "Mila", url: "https://mila.quebec/fr" },
  },
};
