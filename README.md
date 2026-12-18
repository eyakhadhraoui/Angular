# 🅰️ Angular — Workshop & Étude de cas

![Angular](https://img.shields.io/badge/Angular-18.2-DD0031?logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=nodedotjs&logoColor=white)

> Application web développée avec **Angular 18** dans le cadre des ateliers (workshops) du module Angular à **ESPRIT**, et finalisée par une **étude de cas complète**.

<!-- 👉 Remplace cette phrase par le sujet exact de l'étude de cas, par exemple :
« Application de gestion de … permettant d'ajouter, modifier, supprimer et rechercher des … » -->

---

## 📑 Sommaire

- [Fonctionnalités](#-fonctionnalités)
- [Notions Angular mises en œuvre](#-notions-angular-mises-en-œuvre)
- [Structure du projet](#-structure-du-projet)
- [Installation](#-installation)
- [Commandes utiles](#️-commandes-utiles)
- [Auteure](#-auteure)

---

## ✨ Fonctionnalités

<!-- 👉 Adapte cette liste au sujet de l'étude de cas -->
- Affichage d'une liste d'éléments
- Ajout, modification et suppression (CRUD)
- Recherche et filtrage
- Navigation entre plusieurs pages
- Formulaires avec validation

---

## 🧠 Notions Angular mises en œuvre

| Notion | Utilisation |
|---|---|
| **Composants** | Découpage de l'interface en composants réutilisables |
| **Data binding** | Interpolation, property binding, event binding, two-way binding (`ngModel`) |
| **Directives** | `*ngFor`, `*ngIf`, `ngClass`, `ngStyle` |
| **Communication entre composants** | `@Input()` / `@Output()` avec `EventEmitter` |
| **Routing** | Routes, paramètres d'URL, navigation |
| **Services & injection de dépendances** | Logique métier et partage des données |
| **Formulaires** | Template-driven et/ou Reactive Forms, avec validation |
| **HttpClient** | Appels à une API REST (ou json-server) |
| **Pipes** | Formatage des données affichées |

<!-- 👉 Supprime les lignes qui ne sont pas utilisées dans le projet -->

---

## 📁 Structure du projet

```
Angular/
├── public/                 # Ressources statiques
├── src/
│   ├── app/
│   │   ├── components/     # Composants de l'application
│   │   ├── services/       # Services (accès aux données)
│   │   ├── models/         # Interfaces / classes métier
│   │   ├── app.routes.ts   # Définition des routes
│   │   └── app.component.* # Composant racine
│   ├── index.html
│   ├── main.ts
│   └── styles.css
├── angular.json
├── package.json
└── tsconfig.json
```

<!-- 👉 Ajuste les dossiers pour qu'ils correspondent à src/app -->

---

## 🚀 Installation

### Prérequis
- [Node.js](https://nodejs.org) 18 ou plus
- Angular CLI 18 :
  ```bash
  npm install -g @angular/cli@18
  ```

### Lancer le projet

```bash
git clone https://github.com/eyakhadhraoui/Angular.git
cd Angular
npm install
ng serve
```

Ouvrir ensuite **http://localhost:4200/**. L'application se recharge automatiquement à chaque modification.

<!-- 👉 Si le projet utilise json-server, ajoute :
```bash
npx json-server --watch db.json --port 3000
```
-->

---

## ⚙️ Commandes utiles

| Commande | Rôle |
|---|---|
| `ng serve` | Lance le serveur de développement |
| `ng build` | Compile le projet dans `dist/` |
| `ng test` | Lance les tests unitaires (Karma) |
| `ng generate component nom` | Crée un nouveau composant (`ng g c nom`) |
| `ng generate service nom` | Crée un nouveau service (`ng g s nom`) |

---

## 👩‍💻 Auteure

**Eya Khadhraoui** — [@eyakhadhraoui](https://github.com/eyakhadhraoui)

Projet académique réalisé à ESPRIT, dans le module **Framework Angular**.
