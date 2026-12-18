# ❄️ Travel App: Winter Holiday Booking

A mobile app to discover and book winter holiday packages, built with **React Native**, **Expo** and **TypeScript**. Built over a weekend as a UI/UX study: smooth animations, tab navigation and well-organised static data.

[![CI](https://github.com/LeoTolotti/winter-travel-app/actions/workflows/ci.yml/badge.svg)](https://github.com/LeoTolotti/winter-travel-app/actions/workflows/ci.yml)
![React Native](https://img.shields.io/badge/React_Native-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo_53-000020?style=flat-square&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white)
![Reanimated](https://img.shields.io/badge/Reanimated-6E44FF?style=flat-square)

## 📱 Preview

<p float="left">
  <img src="https://github.com/user-attachments/assets/12699a43-9462-4c6b-a700-12a3a494b9b6" width="200" />
  <img src="https://github.com/user-attachments/assets/f5d3dde5-bfbd-4d21-8bef-d6c29a2b4ce3" width="200" />
  <img src="https://github.com/user-attachments/assets/b61885d1-40ac-4907-93dc-8cf08551592c" width="200" />
  <img src="https://github.com/user-attachments/assets/600a7c5e-9b4b-454b-8803-d039ebd88bff" width="200" />
  <img src="https://github.com/user-attachments/assets/a7dd84b9-070b-4c36-8483-f04a8a97b9f9" width="200" />
</p>

**Demo video:**

https://github.com/user-attachments/assets/ac85e064-dddd-4221-a03e-aac4c0eea530

## ✨ Features

- 🗺️ Winter destinations with images, descriptions and ratings
- 🔍 Category filters (ski, adventure, luxury and more)
- 📅 Calendar to pick travel dates
- ❤️ Favourites and a simulated travel history
- ⚡ Scroll and entrance animations, cached images
- 🧭 Tab navigation with Expo Router: Home, Search, Calendar, Profile

## 🛠 Tech stack

| Area         | Libraries                                                      |
| ------------ | -------------------------------------------------------------- |
| Framework    | React Native 0.79, Expo 53, Expo Router 5 (file-based routing) |
| Language     | TypeScript                                                     |
| Animation    | React Native Reanimated, React Native Animatable               |
| UI           | React Native Calendars, Expo Google Fonts, vector icons        |
| Monetisation | Google Mobile Ads (interstitial example)                       |

## 🧱 Project structure

```
src/
├─ app/             # Screens (Expo Router)
│  ├─ (tabs)/       # Home, Search, Calendar, Profile
│  ├─ welcome.tsx
│  └─ _layout.tsx
├─ components/      # Reusable UI: cards, lists, modals, rating, tabs
├─ types/           # Shared types (Destination)
├─ __tests__/       # Unit and component tests
├─ database/        # Static destination data and texts
└─ utils/           # Colors, routes, URLs and destination helpers
```

## 🚀 Getting started

```bash
git clone https://github.com/LeoTolotti/winter-travel-app.git
cd winter-travel-app
npm install
npx expo start
```

Open it in Expo Go, or in an iOS simulator / Android emulator.

```bash
npm test          # unit and component tests
npm run lint      # ESLint (Expo config) + Prettier check with format:check
npm run typecheck
```

## 📝 Notes

A personal study project: all destinations and prices are mock data.

## 🧠 Technical decisions

- **Expo Router** for file-based navigation with typed routes.
- **Typed static data** (`src/database`) with pure helpers for filtering, search, prices and ratings, which keeps the screens thin and the logic unit-tested.
- **expo-image with a disk cache** for the remote photos, replacing an unmaintained library whose cache never worked.
- **Accessibility labels** on interactive elements, which also make the component tests read like user actions.

## ⚠️ Known limitations

- **No backend**: destinations and prices are static mock data, and "Buy now" only closes the modal.
- **Favorites are kept in memory** and reset when the app restarts.
- **The calendar is not connected to bookings**, and the profile options (favorites, history, settings) are display only.
- **Ads use Google's test IDs in development**; the production ad unit is hardcoded.

## 🔮 Roadmap

- Persist favorites on the device
- Connect the calendar to the booking flow
- A small API for destinations and bookings

## 📄 License

MIT. See [LICENSE](LICENSE).

---

Built by [Leonardo Tolotti](https://www.linkedin.com/in/leonardotolotti).
