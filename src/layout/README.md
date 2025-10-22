# Layout Components

Ce dossier contient les composants de layout qui définissent la structure générale de l'application.

## 📁 Structure

### `Layout.tsx`

**Composant principal** - Encapsule toute la structure de l'application

- ✅ Navbar en haut
- ✅ Header conditionnel (optionnel)
- ✅ Contenu principal (children)
- ✅ Footer en bas
- ✅ Layout responsive avec flexbox

**Props :**

- `children`: Contenu à afficher
- `showHeader`: Afficher le header (défaut: false)
- `headerTitle`: Titre du header
- `headerIcon`: Icône du header
- `headerSubtitle`: Sous-titre du header

### `Navbar.tsx`

**Barre de navigation** - Navigation principale de l'application

- ✅ Logo et titre
- ✅ Bouton de basculement de thème
- ✅ Navigation responsive

### `Header.tsx`

**En-tête de page** - En-tête standardisé pour les pages

- ✅ Titre avec icône
- ✅ Sous-titre optionnel
- ✅ Design cohérent

### `Footer.tsx`

**Pied de page** - Footer informatif et élégant

- ✅ Informations sur l'application
- ✅ Liens utiles
- ✅ Technologies utilisées
- ✅ Copyright

## 🎯 Utilisation

### Layout de base (sans header)

```tsx
import { Layout } from "../layout";

<Layout>
  <div>Contenu de la page</div>
</Layout>;
```

### Layout avec header

```tsx
import { Layout } from "../layout";

<Layout
  showHeader={true}
  headerTitle="Ma Page"
  headerIcon="fas fa-home"
  headerSubtitle="Description de la page"
>
  <div>Contenu de la page</div>
</Layout>;
```

### Composants individuels

```tsx
import { Navbar, Header, Footer } from "../layout";

// Utilisation séparée des composants
<Navbar />
<Header title="Titre" icon="fas fa-icon" />
<div>Contenu</div>
<Footer />
```

## 🚀 Avantages

**📦 Structure Cohérente :**

- ✅ Layout uniforme sur toute l'application
- ✅ Header et Footer automatiques
- ✅ Responsive design intégré

**🔧 Flexibilité :**

- ✅ Header conditionnel
- ✅ Props configurables
- ✅ Composants réutilisables

**⚡ Performance :**

- ✅ Structure optimisée
- ✅ CSS Grid/Flexbox
- ✅ Composants légers

**🎨 Design System :**

- ✅ Styles cohérents
- ✅ Thème intégré
- ✅ Composants modulaires
