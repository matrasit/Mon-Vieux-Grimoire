# Mon Vieux Grimoire

## Présentation du projet

Ce projet a été réalisé dans le cadre de ma formation Développeur Web chez OpenClassrooms.

Mon Vieux Grimoire est une application web de référencement et de notation de livres permettant aux utilisateurs de partager leurs lectures, de consulter les ouvrages disponibles et de leur attribuer une note.

Le front-end de l'application était fourni. Ma mission consistait à développer le back-end, à mettre en place une API REST sécurisée, à gérer les données avec MongoDB et à optimiser les images dans une démarche de Green Code.

## Objectifs du projet

- Développer un serveur avec Node.js et Express.
- Créer une API REST.
- Implémenter une base de données MongoDB.
- Mettre en place un système d'authentification sécurisé.
- Gérer les droits d'accès des utilisateurs.
- Gérer l'enregistrement, l'optimisation et la suppression des images.
- Implémenter un système de notation des livres.

## Fonctionnalités

### Gestion des utilisateurs

- Inscription et connexion.
- Hachage des mots de passe avec bcrypt.
- Authentification par JSON Web Token (JWT).
- Contrôle de l'unicité des adresses électroniques.

### Gestion des livres

- Consultation de l'ensemble des livres.
- Consultation des informations détaillées d'un livre.
- Ajout d'un nouveau livre.
- Modification et suppression d'un livre par son propriétaire.
- Attribution d'une note comprise entre 0 et 5.
- Calcul automatique de la note moyenne.
- Interdiction de noter plusieurs fois un même livre.
- Récupération des trois livres les mieux notés.

### Gestion et optimisation des images

- Téléchargement des images avec Multer.
- Vérification du type et de la taille des fichiers.
- Optimisation des images avec Sharp.
- Conversion au format WebP.
- Redimensionnement et compression des images.
- Suppression des images associées lors de la suppression d'un livre.
- Suppression de l'ancienne image lors de son remplacement.

## Technologies utilisées

| Technologie | Utilisation |
|---|---|
| JavaScript | Langage de programmation |
| Node.js | Environnement d'exécution |
| Express | Framework back-end |
| MongoDB Atlas | Base de données NoSQL |
| Mongoose | Modélisation et gestion des données |
| bcrypt | Hachage des mots de passe |
| JSON Web Token | Authentification |
| Multer | Gestion des fichiers |
| Sharp | Optimisation des images |
| dotenv | Gestion des variables d'environnement |
| Nodemon | Redémarrage automatique du serveur |
| React | Front-end fourni |
| Git / GitHub | Gestion de versions |

## Architecture du back-end

Le back-end est organisé de manière à séparer les différentes responsabilités de l'application.

- **controllers/** : logique métier et traitement des requêtes.
- **models/** : définition des modèles de données MongoDB.
- **routes/** : définition des routes de l'API.
- **middleware/** : authentification, gestion et optimisation des images.
- **images/** : stockage des images optimisées.
- **app.js** : configuration de l'application Express.
- **server.js** : configuration et démarrage du serveur.

## Routes de l'API

| Méthode | Route | Authentification | Description |
|---|---|---|---|
| POST | /api/auth/signup | Non | Inscription |
| POST | /api/auth/login | Non | Connexion |
| GET | /api/books | Non | Récupération des livres |
| GET | /api/books/:id | Non | Récupération d'un livre |
| GET | /api/books/bestrating | Non | Récupération des trois meilleurs livres |
| POST | /api/books | Oui | Création d'un livre |
| PUT | /api/books/:id | Oui | Modification d'un livre |
| DELETE | /api/books/:id | Oui | Suppression d'un livre |
| POST | /api/books/:id/rating | Oui | Notation d'un livre |

## Green Code

Une attention particulière a été portée à l'optimisation des images afin de réduire leur poids, l'espace de stockage utilisé et la quantité de données transférées.

Les images téléchargées sont automatiquement :

- redimensionnées à une largeur maximale de 600 pixels ;
- converties au format WebP ;
- compressées avec une qualité de 80 % ;
- enregistrées avec un nom de fichier unique.

Lors des tests, les réductions de poids constatées ont notamment atteint 23,6 % et 63,2 %, selon les images utilisées.

## Installation et lancement du projet

### Prérequis

- Node.js
- npm
- Git
- Un compte et une base de données MongoDB Atlas

### 1. Cloner le repository

```bash
git clone https://github.com/matrasit/Mon-Vieux-Grimoire.git
cd Mon-Vieux-Grimoire
```

### 2. Configurer le back-end

Depuis la racine du projet :

```bash
cd backend
npm install
```

Créer un fichier `.env` dans le dossier `backend` en utilisant le fichier `.env.example` comme modèle.

Renseigner les variables d'environnement suivantes :

```ini
MONGODB_URI=votre_uri_de_connexion_mongodb
JWT_SECRET=votre_cle_secrete_jwt
```

| Variable | Description |
|---|---|
| MONGODB_URI | URI de connexion à MongoDB Atlas |
| JWT_SECRET | Clé secrète utilisée pour signer et vérifier les tokens JWT |

Il est nécessaire de configurer un utilisateur de base de données MongoDB Atlas et d'autoriser l'adresse IP de la machine utilisée.

Le fichier `.env` contient des informations confidentielles et ne doit jamais être publié sur GitHub.

### 3. Démarrer le back-end

```bash
node server.js
```

Le serveur est accessible à l'adresse :

http://localhost:4000

### 4. Installer et démarrer le front-end

Ouvrir un deuxième terminal depuis la racine du projet :

```bash
cd frontend
npm install
npm run start
```

L'application est accessible à l'adresse :

http://localhost:3000

Les deux serveurs doivent rester actifs simultanément pour permettre le bon fonctionnement de l'application.
