# Vue Professional App

A modern, professional Vue.js application built with the latest technologies and best practices.

## 🚀 Tech Stack

- **Vue 3** - The Progressive JavaScript Framework
- **Vite** - Lightning fast build tool
- **TypeScript** - Type safety and better developer experience
- **Tailwind CSS** - Utility-first CSS framework with design tokens
- **Pinia** - State management
- **Vue Router** - Routing with guards
- **ApexCharts** - Modern charting library
- **Lucide Vue** - Beautiful & consistent icons
- **Headless UI** - Unstyled, fully accessible UI components

## 🏗️ Project Structure

```
src/
├── components/          # Reusable components
│   ├── ui/             # Base UI components
│   ├── forms/          # Form components
│   └── charts/         # Chart components
├── views/              # Page components
├── stores/             # Pinia stores
├── composables/        # Vue composables
├── utils/              # Utility functions
├── types/              # TypeScript types
├── services/           # API services
└── assets/             # Static assets
    └── css/            # Stylesheets and design tokens
```

## 🎨 Design System

The application uses a comprehensive design token system with:

- **Color Palette**: Primary, secondary, neutral, and status colors
- **Typography**: Consistent font sizes and line heights
- **Spacing**: Standardized spacing scale
- **Border Radius**: Consistent corner radius values
- **Shadows**: Depth and elevation system
- **Dark Mode**: Full dark theme support

## 🔐 Authentication & Authorization

- User authentication with role-based access control
- Protected routes with navigation guards
- Admin panel for user management
- Persistent sessions with localStorage

## 📊 Features

- **Dashboard**: Overview with stats and charts
- **User Management**: Admin panel for managing users
- **Profile Management**: User profile and settings
- **Theme Switching**: Light/dark/system theme support
- **Responsive Design**: Mobile-first approach
- **Accessibility**: WCAG compliant components

## 🛠️ Development

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## 🎯 Usage

### Default Login

- **Email**: admin@example.com
- **Password**: password123

### Key Features

1. **Authentication Flow**
   - Login/logout functionality
   - Role-based route protection
   - Persistent sessions

2. **Dashboard**
   - Real-time statistics
   - Interactive charts
   - Recent activity feed

3. **Admin Panel** (Admin role required)
   - User management
   - System statistics
   - User creation/editing

4. **Profile Management**
   - Personal information editing
   - Password changes
   - Theme preferences
   - Account settings

### Components

The app includes a comprehensive set of reusable components:

- **BaseButton**: Configurable button with variants and loading states
- **BaseInput**: Form input with validation and icon support
- **BaseModal**: Accessible modal dialog
- **LineChart**: Responsive chart component with theme support

### Design Tokens

All styling uses CSS custom properties defined in `src/assets/css/tokens.css`:

```css
/* Example usage */
.component {
  background: var(--color-primary-500);
  padding: var(--spacing-md);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
}
```

## 🌙 Dark Mode

The application supports three theme modes:
- **Light**: Traditional light theme
- **Dark**: Dark theme for better visibility in low light
- **System**: Automatically matches system preference

Theme state is managed by Pinia and persisted to localStorage.

## 📱 Responsive Design

Built with mobile-first approach using Tailwind CSS responsive utilities:

- **Mobile**: Single column layouts, touch-friendly interactions
- **Tablet**: Two-column layouts, optimized spacing
- **Desktop**: Full layouts with sidebars and advanced features

## 🔧 Customization

### Adding New Components

1. Create component in appropriate directory
2. Follow naming convention (PascalCase)
3. Use TypeScript for type safety
4. Implement accessibility features
5. Add to component exports

### Extending Design Tokens

1. Add new tokens to `tokens.css`
2. Update `tailwind.config.js` mapping
3. Use CSS custom properties in components
4. Test in both light and dark themes

### Adding New Routes

1. Create view component in `src/views/`
2. Add route to `src/router/index.ts`
3. Configure meta fields for authentication
4. Update navigation if needed

## 📄 License

This project is licensed under the MIT License.
