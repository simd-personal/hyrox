# Hyrox Training App

A lightweight React Native fitness training app built with Expo, focused on Hyrox-style workouts.

## Features

- Dark mode UI with high contrast for gym use
- Full Hyrox simulation with 8km running + 8 stations
- Strength, Cardio, and Endurance training options
- YouTube video demos for exercises
- Built-in timers and progress tracking
- Haptic feedback for workout milestones
- No login or backend required - everything runs locally

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the Expo development server:
```bash
npm start
```

3. Run on your device:
   - Scan the QR code with Expo Go app (iOS/Android)
   - Or press `i` for iOS simulator / `a` for Android emulator

## Project Structure

```
hyrox/
├── App.js                 # Main app entry with navigation
├── screens/               # Screen components
│   ├── SplashScreen.js
│   ├── HomeScreen.js
│   ├── HyroxScreen.js
│   ├── WorkoutListScreen.js
│   └── WorkoutDetailScreen.js
├── components/            # Reusable components
│   ├── Logo.js
│   ├── Card.js
│   ├── Timer.js
│   └── VideoPlayer.js
├── data/                  # Workout data
│   └── workouts.js
└── styles.js             # Global styles and theme
```

## Theme

- Background: #000000 (Black)
- Text: #FFFFFF (White)
- Accents: #FFD700 (Yellow)

## Workouts

The app includes hardcoded workouts:
- **Hyrox Full Simulation**: Complete 8km run with 8 functional stations
- **Strength Training**: Basic strength exercises
- **Cardio Training**: Interval training routines
- **Endurance Drills**: Long-distance and circuit training

## Adding YouTube Videos

You can add YouTube videos to exercises in two ways:

1. **Video ID only** (recommended for shorter format):
```javascript
youtubeVideoId: 't8teWM7jbDI'
```

2. **Full YouTube URL** (easier - just paste the URL):
```javascript
youtubeUrl: 'https://www.youtube.com/watch?v=t8teWM7jbDI'
// or
youtubeUrl: 'https://youtu.be/t8teWM7jbDI'
```

The app automatically extracts the video ID from URLs, so you can paste any YouTube URL format and it will work!

## Notes

- YouTube videos are set to autoplay, loop, and muted by default
- All workout data is stored locally in `data/workouts.js`
- The app uses Expo Haptics for tactile feedback
- No backend or authentication required

## License

Free to use and modify.

