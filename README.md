# UFood

Application web Vue.js pour la gestion de tâches de tableaux en colones style Kanban.
Cette application est faite en anglais, cette documentation ne reflète donc pas son language.

## Configuration

### 1. Créer le fichier de configuration

Créez un fichier `.env.local` à la racine du projet avec les variables d'environnement suivantes :

```env
VITE_APP_API_URL=https://utasks-026af75f15a3.herokuapp.com/api
```

**Variables d'environnement :**

- `VITE_APP_API_URL` : URL de l'API UTask

## Prérequis

- [Node.js](https://nodejs.org/en/) (version LTS recommandée)

Vérifier que Node est installé avec la commande:

## Installation et lancement

1. Installer les dépendances :

```bash
npm install
```

2. Lancer l'application en mode développement :

```bash
npm run dev
```

L'application sera disponible à l'adresse http://localhost:5173/

## Notes

L'édition des champs est _inline_, c'est-à-dire qu'en cliquant dessus, ils deviennent éditables
et appuyer sur Entrer (Enter) confirme le changement, Échap (ESC) l'annule.

Étant donné cette première version, tout utilisateur créé est stocké en `LocalStorage`, donc il peut
y avoir des désynchonisations si les entitées sont changées directement dans le Backend sans utiliser
l'application web.
