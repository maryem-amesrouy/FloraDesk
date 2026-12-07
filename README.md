# FloraDesk
FloraDesk est une application web qui aide à gérer l'inventaire d'une pépinière. Elle permet de consulter les plantes, de suivre les quantités disponibles et de calculer la valeur du stock en dirhams (DH).

L'objectif du projet est de faciliter la consultation et la gestion quotidienne des plantes grâce à une interface simple.

# Fonctionnalités

    - Affichage du stock : consultation des plantes sous forme de cartes.
    - Ajout d'une plante : formulaire pour ajouter une nouvelle plante à l'inventaire.
    - Modification : mise à jour des informations d'une plante existante.
    - Suppression : retrait d'une plante de la liste.
    - Recherche : recherche d'une plante par son nom.
    - Filtrage : affichage des plantes selon leur catégorie.
    - Tri : classement par nom, prix ou quantité.
    - Météo : recherche d'une ville et affichage des informations météorologiques disponibles (température, humidité et vent).


# Technologies utilisées

    . HTML5 — structure de l'application.
    . Tailwind CSS — mise en forme de l'interface via CDN.
    . JavaScript — logique et interactions dynamiques.
    . Font Awesome — icônes.
    . JSON — données initiales des plantes.
    . Open-Meteo API — géolocalisation des villes et données météorologiques.

# Structure du projet

    FloraDesk/
    ├── photos/       # Images utilisées dans le projet
    ├── index.html    # Page principale de l'application
    ├── apps.js       # Fonctionnalités et interactions JavaScript
    ├── plants.json   # Données des plantes
    └── README.md     # Documentation du projet

# Installation et lancement

    1 .Cloner le dépôt :
        git clone https://github.com/maryem-amesrouy/FloraDesk.git

    2 .Accéder au dossier :
        cd FloraDesk

    3 .Lancer le projet :
        Ouvrir le dossier dans Visual Studio Code, puis lancer index.html
    
# À propos de la météo

    La fonctionnalité météo utilise les services gratuits d'Open-Meteo :
    - l'API de géocodage permet de retrouver les coordonnées d'une ville ;
    - l'API Forecast fournit les informations météorologiques.
      Une connexion Internet est nécessaire pour utiliser cette fonctionnalité.

# Gestion du projet

    - La planification et le suivi des tâches sont réalisés avec Jira.
    - Le versioning est assuré avec Git et GitHub en utilisant des commits conventionnels.


# Auteur

    Maryem Amesrouy
    . YouCode Youssoufia — Promotion 2026/2027
    . Projet individuel — Sprint 3
    . Du 30 novembre au 4 décembre 2026.


