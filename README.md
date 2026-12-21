SurfMaster est une application web de surf conçue pour présenter du contenu vidéo, accompagner les débutants, valoriser les planches et les sessions, et préparer l'échange entre pratiquants et professionnels.
Le dépôt rassemble une interface React moderne développée avec Vite, une ancienne variante créée avec Create React App, une API Django REST Framework et des exemples Python de calculs liés au matériel de surf.
## Sommaire
- [Vue d'ensemble](#vue-densemble)
- [Fonctionnalités](#fonctionnalités)
- [Architecture](#architecture)
- [Structure du dépôt](#structure-du-dépôt)
- [Prérequis](#prérequis)
- [Installation locale](#installation-locale)
- [Lancement](#lancement)
- [Interface utilisateur](#interface-utilisateur)
- [API REST](#api-rest)
- [Base de données](#base-de-données)
- [Déploiement](#déploiement)
- [Tests](#tests)
- [Configuration Docker](#configuration-docker)
- [Exemples Python](#exemples-python)
- [État d'avancement](#état-davancement)
- [Sécurité et maintenance](#sécurité-et-maintenance)
- [Contribution](#contribution)
- [Licence et droits d’auteur](#licence-et-droits-dauteur)
## Vue d'ensemble
La partie principale du projet se trouve dans `frontend-vite`. Elle utilise React 18, TypeScript, Vite et React Router pour fournir une application monopage responsive.
Le dossier `backend` contient une API Django organisée autour de modèles représentant les utilisateurs, les vidéos, les commentaires, les mentions « aime » et les fichiers. Cette API reste indépendante de l'interface et peut être exécutée sur un autre processus ou une autre machine.
Le dossier `frontend-react` conserve une première implémentation du site réalisée avec Create React App. Il est principalement documentaire et historique : la variante de référence pour les développements actuels est `frontend-vite`.
## Fonctionnalités
### Interface principale
- page d'accueil présentant les objectifs et les services de SurfMaster ;
- navigation responsive avec menu mobile ;
- page « Beginner » préparée pour les contenus destinés aux débutants ;
- galerie verticale de vidéos avec défilement via le composant `VideoCarousel` ;
- lecture des médias avec contrôles intégrés ;
- affichage des informations de publication : auteur, description, date, heure, mentions « j'aime » et commentaires ;
- pages d'offres CLASSIC et PRO ;
- pages À propos, contact, réseaux sociaux et dons ;
- modales d'inscription et de connexion ;
- liens vers Discord, TikTok, PayPal et Buy Me a Coffee ;
- page 404 pour les routes inconnues ;
- ressources graphiques locales : photographies, vidéos, polices et icônes SVG.
### API backend
- opérations CRUD sur les utilisateurs ;
- opérations CRUD sur les classements étoiles ;
- opérations CRUD sur les vidéos ;
- opérations CRUD sur les commentaires ;
- opérations CRUD sur les mentions « j'aime » des commentaires ;
- opérations CRUD sur les mentions « j'aime » des vidéos ;
- routes d'envoi et de téléchargement de fichiers vidéo.
## Architecture
```text
Navigateur
    |
    | HTTP
    v
Frontend React (Vite)
    |
    | API REST Django
    v
Django REST Framework
    |
    v
SQLite
```
### Frontend
| Élément | Technologie |
| --- | --- |
| Framework | React 18 |
| Bundler | Vite 4 |
| Langage | TypeScript et JavaScript |
| Routage | React Router 6 |
| Requêtes HTTP | Axios |
| Interface | Bootstrap, React Bootstrap, CSS |
| Carrousel vidéo | React Slick |
| Lecteur vidéo | React Player |
| Modales | React Modal |
| Dates | date-fns |
### Backend
| Élément | Technologie |
| --- | --- |
| Framework | Django 4.2 |
| API | Django REST Framework |
| Base de données | SQLite |
| Authentification déclarée | Django REST Framework JWT |
| Administration | Django Admin |
## Structure du dépôt
```text
.
├── backend/
│   ├── api/
│   │   ├── management/commands/  # Initialisation des données locales
│   │   ├── migrations/           # Historique du schéma Django
│   │   ├── models.py             # Modèles métier
│   │   ├── serializers.py        # Sérialiseurs REST
│   │   ├── urls.py               # Routes de l'API
│   │   └── views.py              # Vues et opérations CRUD
│   ├── backend/
│   │   ├── settings.py           # Configuration Django
│   │   ├── urls.py               # Routes racines
│   │   └── wsgi.py/asgi.py       # Interfaces de serveur
│   ├── db.sqlite3                # Base SQLite locale
│   ├── dockerfile                # Image backend proposée
│   └── requirements.txt          # Dépendances Python
├── frontend-vite/
│   ├── public/                   # Ressources publiques
│   └── src/
│       ├── Backend/              # Adaptateurs applicatifs
│       ├── Components/shared/    # Composants communs
│       ├── Pages/                # Pages routées
│       └── Resources/            # Images, vidéos, polices et icônes
├── frontend-react/
│   ├── public/
│   └── src/                      # Première implémentation React
├── Samples/
│   ├── Flottability.py           # Calcul relatif à la flottabilité
│   ├── HoulCalculator.py         # Calcul lié aux vagues
│   └── LitersConversion.py       # Conversion de volumes
├── scripts/
│   └── secret_key.py             # Utilitaire de génération de clé
└── Infos/                        # Informations historiques du projet
```
## Prérequis
### Frontend
- Node.js 18 ou supérieur recommandé ;
- npm ou Yarn ;
- navigateur moderne compatible ES modules.
### Backend
- Python 3.9 recommandé ;
- pip ;
- environnement virtuel Python recommandé ;
- SQLite inclus avec Python.
## Installation locale
Toutes les commandes doivent être exécutées depuis la racine du dépôt.
### 1. Installer le frontend principal
```bash
cd frontend-vite
npm install
```
La commande peut être remplacée par :
```bash
yarn install
```
### 2. Installer le backend
Créer et activer un environnement virtuel :
```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
python -m pip install -r backend/requirements.txt
```
Sur Windows :
```powershell
python -m venv .venv
.venv\Scripts\activate
python -m pip install --upgrade pip
python -m pip install -r backend\requirements.txt
```
Appliquer les migrations :
```bash
cd backend
python manage.py migrate
```
Pour créer un superutilisateur Django :
```bash
python manage.py createsuperuser
```
Pour charger les données locales prédéfinies :
```bash
python manage.py init_local_dev
```
La commande `init_local_dev` supprime les utilisateurs contenus dans le modèle applicatif `Users`, crée trois profils exemples et ajoute un administrateur. Elle requiert les variables `DJANGO_ADMIN_EMAIL` et `DJANGO_ADMIN_PASSWORD`. Les réglages Django requièrent aussi `DJANGO_SECRET_KEY` ; `JWT_SECRET_KEY` est facultative et reprend cette dernière si elle n'est pas définie. Les noms de variables sont listés dans `backend/.env.example`.
## Lancement
### Frontend
Depuis `frontend-vite` :
```bash
npm run dev
```
L'adresse par défaut de Vite est généralement `http://localhost:5173`.
Pour produire les fichiers statiques :
```bash
npm run build
```
Pour prévisualiser la version compilée :
```bash
npm run preview
```
### Backend
Depuis `backend` :
```bash
python manage.py runserver
```
L'API est disponible par défaut sur `http://127.0.0.1:8000/`, l'administration sur `http://127.0.0.1:8000/admin/` et les routes REST sous `/api/`.
## Interface utilisateur
### Routes frontend
| Route | Page | Description |
| --- | --- | --- |
| `/` | Accueil | Présentation générale du projet |
| `/beginner` | Débutants | Page d'introduction réservée aux débutants |
| `/watch` | Vidéos | Carrousel vertical de contenus vidéo |
| `/plans` | Abonnements | Présentation des offres CLASSIC et PRO |
| `/about` | À propos | Présentation, contact, dons et réseaux |
| `/account/*` | Compte | Portail d'inscription et de connexion |
| `*` | 404 | Page pour les routes inexistantes |
## API REST
Toutes les routes applicatives sont préfixées par `/api/`.
| Ressource | Collection | Élément |
| --- | --- | --- |
| Utilisateurs | `GET, POST /api/users/` | `GET, PUT, PATCH, DELETE /api/users/<id>/` |
| Étoiles | `GET, POST /api/stars/` | `GET, PUT, PATCH, DELETE /api/stars/<id>/` |
| Vidéos | `GET, POST /api/videos/` | `GET, PUT, PATCH, DELETE /api/videos/<id>/` |
| Commentaires | `GET, POST /api/comments/` | `GET, PUT, PATCH, DELETE /api/comments/<id>/` |
| Mentions sur commentaires | `GET, POST /api/commentlikes/` | `GET, PUT, PATCH, DELETE /api/commentlikes/<id>/` |
| Mentions sur vidéos | `GET, POST /api/likes/` | `GET, PUT, PATCH, DELETE /api/likes/<id>/` |
### Fichiers vidéo
| Opération | Route |
| --- | --- |
| Envoi | `POST /api/upload_video/` |
| Téléchargement | `GET /api/download_video/<file_id>/` |
Les vues de fichiers constituent une première implémentation. L'upload attend une clé de fichier nommée `file` dans une requête `multipart/form-data`.
## Base de données
La configuration utilise SQLite avec le fichier `backend/db.sqlite3`. Les principales entités sont :
- `Users` : identité, pseudonyme, avatar, type d'abonnement, sexe, tags et date de création ;
- `Stars` : note associée à un utilisateur ;
- `Videos` : auteur, fichier source, note, mentions « j'aime », partage, date, heure, description et arrière-plan ;
- `Comments` : commentaire associé à une vidéo et à son auteur ;
- `CommentLike` : utilisateur ayant aimé un commentaire ;
- `Like` : utilisateur ayant aimé une vidéo ;
- `File` : fichier vidéo téléversé.
Les migrations peuvent être ajoutées après une modification des modèles :
```bash
cd backend
python manage.py makemigrations
python manage.py migrate
```
## Déploiement
### Firebase Hosting
Le dossier `frontend-vite` contient une configuration Firebase qui publie le contenu du dossier `dist` et redirige toutes les routes vers `index.html`.
```bash
cd frontend-vite
npm run build
firebase deploy
```
Cette procédure nécessite Firebase CLI, une authentification Firebase et un projet associé dans `.firebaserc`.
### Django
Avant un déploiement Django, les réglages suivants doivent être remplacés par des valeurs externes et sécurisées :
- `SECRET_KEY` ;
- `DEBUG` ;
- `ALLOWED_HOSTS` ;
- clés JWT ;
- authentification ;
- CORS ;
- base de données de production ;
- stockage des fichiers ;
- TLS et sécurité des cookies.
Le backend doit également servir les fichiers média via une configuration adaptée et ne doit pas utiliser SQLite pour une charge de production simultanée.
## Tests
Depuis `frontend-vite` :
```bash
npm run lint
npm run build
```
Le script définit actuellement ESLint pour les fichiers JavaScript et JSX uniquement. Les fichiers TypeScript ne sont pas entièrement couverts par cette commande.
Depuis `frontend-react` :
```bash
npm test
npm run build
```
Depuis `backend` :
```bash
python manage.py test
```
Les tests automatisés existants sont limités. Toute modification du comportement fonctionnel devrait ajouter des tests ciblés côté frontend et Django.
## Configuration Docker
Des modèles Docker sont présents dans `backend/dockerfile`, `backend/docker-compose.yml`, `frontend-vite/src/dockerfile` et `frontend-vite/src/docker-compose.yml`.
Ils servent actuellement de base expérimentale et contiennent des chemins ou commandes à adapter avant utilisation. L'image frontend référence notamment Yarn, tandis que le dépôt fournit aussi des fichiers npm. Les Docker Compose doivent recevoir les chemins réels de build, les ports, les variables d'environnement et les dépendances entre services.
Une bonne configuration de production devra au minimum :
- utiliser le bon contexte de build ;
- remplacer les chemins factices ;
- exposer Vite sur le port attendu ;
- passer `DJANGO_SETTINGS_MODULE=backend.settings` ;
- appliquer les migrations au démarrage ;
- connecter le frontend et l'API via une URL stable ;
- utiliser des volumes adaptés aux fichiers téléversés ;
- remplacer SQLite si plusieurs instances sont nécessaires.
## Exemples Python
Le dossier `Samples` contient des scripts indépendants issus du travail de recherche lié au surf :
- `HoulCalculator.py` : calculateur lié aux caractéristiques de houle ;
- `LitersConversion.py` : conversions de volumes ;
- `Flottability.py` : calcul relatif à la flottabilité.
Ces scripts ne sont pas encore intégrés comme modules à l'application Django.
## État d'avancement
L'interface présente déjà les écrans principaux et les composants visuels. Plusieurs fonctions sont encore statiques, en démonstration ou en cours d'intégration :
- l'authentification frontend n'appelle pas encore une route Django configurée ;
- les formulaires d'inscription affichent des contenus de prototype ;
- le contenu des vidéos est fourni localement par `VideoCarousel` ;
- `VideoCarousel` référence actuellement `Vid3.mp4`, un fichier absent du dossier `Resources/Videos` ;
- les pages utilisent plusieurs variantes de données visuelles ;
- le backend dispose de modèles CRUD, mais certaines vues de fichiers nécessitent des corrections ;
- aucun paramétrage CORS n'est défini dans Django ;
- les fichiers Docker sont expérimentaux ;
## Contribution
Les contributions doivent respecter les conventions déjà présentes dans le dépôt :
1. créer une branche dédiée ;
2. conserver la séparation `frontend-vite`, `frontend-react` et `backend` ;
3. utiliser la variante Vite pour les nouvelles fonctionnalités frontend ;
4. modifier les modèles Django puis générer les migrations correspondantes ;
5. conserver les noms de routes API existants ou documenter les changements ;
6. vérifier le frontend avec `npm run lint` et `npm run build` ;
7. vérifier le backend avec `python manage.py test` ;
8. fournir des captures ou une description courte des changements visuels ;
9. ne pas inclure de données personnelles, de clé API ou de média protégé.

## Licence et droits d’auteur

Le code de ce projet est proposé sous la licence [**PolyForm Noncommercial 1.0.0**](https://github.com/DivOnYT/DivPortalFrontend/blob/master/LICENSE). Elle autorise les usages non commerciaux prévus par ses conditions et n’accorde pas de droit d’usage commercial. Toute copie ou redistribution doit conserver la licence et l’avis `Required Notice` du fichier [LICENSE](LICENSE).

La licence accorde certains droits d’utilisation ; elle ne transfère pas la titularité des droits d’auteur. L’avis de droit d’auteur identifie DivYT comme titulaire revendiqué pour ce projet. Les contributions de tiers peuvent toutefois être soumises aux droits de leurs auteurs, sauf accord séparé qui en dispose autrement. Les bibliothèques et ressources tierces restent soumises à leurs propres licences.
