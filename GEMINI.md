# Student Profiling & Portfolio (SMK Pesat)

## Project Overview
This is a mobile application built with **Expo (SDK 54)** and **React Native** for managing student profiles, achievements, and portfolios at SMK Pesat. The app features a **Neo-Brutalist** UI design characterized by hard shadows, bold borders, and high-contrast colors (Primary: `#FF7F50`).

### Key Technologies
- **Framework:** Expo (v54.0.33)
- **Navigation:** Expo Router (Stack & Tabs)
- **Language:** TypeScript
- **Styling:** Neo-Brutalist (Custom `RoughShadow` component, StyleSheet)
- **Fonts:** Inter, JetBrains Mono
- **Storage:** AsyncStorage for session management
- **Icons:** Ionicons via `@expo/vector-icons`

## Project Structure
- `app/`: Expo Router pages and layouts.
  - `(tabs)/`: Main authenticated area (Dashboard, Portfolio, Certification, Profile).
  - `public/`: Publicly accessible profiles.
  - `_layout.tsx`: Root layout (Font loading, Navigation stack).
  - `index.tsx`: Landing page & Auth check.
- `components/`: UI components.
  - `ui/`: Core Neo-Brutalist components like `RoughShadow`.
- `constants/`: Global constants.
  - `api.ts`: Backend API URL (currently hardcoded to a local IP).
  - `theme.ts`: Theme-related colors and settings.
- `hooks/`: Custom React hooks (e.g., color scheme, theme colors).
- `assets/`: Images and static assets.

## Building and Running
The project uses standard Expo CLI commands.

### Development
```bash
# Start the Expo development server
npx expo start

# Run on Android
npx expo start --android

# Run on iOS
npx expo start --ios

# Run in web browser
npx expo start --web
```

### Linting
```bash
npx expo lint
```

### Environment Configuration
The backend API URL is defined in `constants/api.ts`. Ensure the IP address matches your local development server if running on a physical device.

## Development Conventions

### UI/UX Style
- Follow the **Neo-Brutalist** design pattern.
- Use the `RoughShadow` component for buttons and containers to maintain consistent hard shadows.
- Accent color: `#FF7F50` (Coral/Orange).
- Backgrounds: Dark (`#253341`) for landing/auth, Light (`#E5E5E5` or `#ffffff`) for content.

### Navigation
- Add new screens in the `app/` directory.
- Use `expo-router`'s `useRouter` and `Link` for navigation.
- Main app screens should be within the `(tabs)` directory to inherit the custom tab bar.

### State & Auth
- Authentication is handled via `AsyncStorage` (key: `user`).
- Redirect logic is primarily in `app/index.tsx`.

### Code Quality
- Strictly use **TypeScript** for all new components and logic.
- Run `npx expo lint` before committing changes.
