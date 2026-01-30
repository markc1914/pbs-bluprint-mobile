# PBS Bluprint Mobile App

<p align="center">
  <img src="assets/crest.png" alt="Phi Beta Sigma Crest" width="120"/>
</p>

<p align="center">
  <strong>ΦΒΣ - Phi Beta Sigma Fraternity, Inc.</strong><br/>
  <em>Culture For Service and Service For Humanity</em>
</p>

---

Official mobile application for Phi Beta Sigma Fraternity, Inc. providing unified access to all fraternity digital portals.

## Overview

The PBS Bluprint app consolidates three essential Phi Beta Sigma web portals into a single, branded mobile experience:

| Portal | Description | URL |
|--------|-------------|-----|
| **International** | Official PBS International Website | phibetasigma1914.org |
| **Member Portal** | Bluprint Member Database & Services | members.phibetasigma1914.org |
| **Chapter Portal** | Chapter Management & Administration | thebluprint.phibetasigma1914.org |

## Screenshots

The app features:
- Custom branded header with ΦΒΣ crest and Greek letters
- Tab-based navigation for easy portal switching
- Full WebView browser with navigation controls
- iOS-optimized safe area handling

## Brand Compliance

This app strictly follows the **Phi Beta Sigma Design & Brand Guidelines (Spring 2025)**:

### Colors
| Color | Hex | Usage |
|-------|-----|-------|
| Royal Blue | `#164f90` | Primary brand color, headers, active states |
| Pure White | `#ffffff` | Backgrounds, text on blue |
| Cool Gray | `#c8c9c7` | Secondary, disabled states |

### Typography
- **Font Family**: Arial (System font equivalent)
- **Greek Letters**: ΦΒΣ displayed prominently in header

### Imagery
- Official PBS Crest used as app icon and header logo
- No unauthorized mascots or symbols

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 18.0 or higher
- **npm** 9.0 or higher (comes with Node.js)
- **Xcode** 15.0 or higher (Mac only, for iOS builds)
- **CocoaPods** (`sudo gem install cocoapods`)
- **Apple Developer Account** (for device deployment)

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/markc1914/pbs-bluprint-mobile.git
cd pbs-bluprint-mobile
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Install iOS Dependencies

```bash
cd ios
pod install
cd ..
```

## Running the App

### Option 1: Expo Go (Development)

The fastest way to test during development:

```bash
npm start
```

1. Install **Expo Go** from the App Store on your iPhone
2. Scan the QR code displayed in terminal with your iPhone camera
3. The app will open in Expo Go

### Option 2: iOS Simulator

```bash
npm run ios
```

This will launch the iOS Simulator and run the app.

### Option 3: Xcode (Physical Device)

1. Open the Xcode workspace:
   ```bash
   open ios/PBSBluprint.xcworkspace
   ```

2. In Xcode:
   - Select your connected iPhone as the build target
   - Go to **Signing & Capabilities**
   - Select your Development Team
   - Update the Bundle Identifier if needed

3. Press **Cmd+R** to build and run on your device

## Building for Production

### Using EAS Build (Recommended)

Expo Application Services provides cloud builds:

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Build for iOS (development)
eas build --platform ios --profile development

# Build for iOS (production/App Store)
eas build --platform ios --profile production
```

### Using Xcode (Local Build)

1. Open `ios/PBSBluprint.xcworkspace` in Xcode
2. Select **Product > Archive**
3. Follow the App Store submission workflow

## Project Structure

```
pbs-bluprint-mobile/
├── app/                          # Expo Router - Screen definitions
│   ├── _layout.tsx              # Root layout with StatusBar
│   └── (tabs)/                  # Tab-based navigation
│       ├── _layout.tsx          # Tab bar + branded header
│       ├── index.tsx            # International website tab
│       ├── member.tsx           # Member portal tab
│       └── chapter.tsx          # Chapter portal tab
│
├── src/                         # Source code
│   ├── components/              # Reusable React components
│   │   └── PortalWebView.tsx   # WebView with navigation controls
│   └── constants/               # App configuration
│       └── theme.ts            # Colors, URLs, typography
│
├── assets/                      # Static assets
│   ├── crest.png               # PBS Official Crest
│   ├── icon.png                # App icon (1024x1024)
│   ├── splash-icon.png         # Splash screen image
│   └── adaptive-icon.png       # Android adaptive icon
│
├── ios/                         # Native iOS project (generated)
│   ├── PBSBluprint/            # iOS app source
│   ├── PBSBluprint.xcworkspace # Xcode workspace (open this)
│   └── Podfile                 # CocoaPods dependencies
│
├── app.json                     # Expo configuration
├── eas.json                     # EAS Build configuration
├── package.json                 # Node.js dependencies
└── tsconfig.json               # TypeScript configuration
```

## Configuration

### Portal URLs

To modify the portal URLs, edit `src/constants/theme.ts`:

```typescript
export const Portals = {
  international: {
    name: 'International',
    url: 'https://phibetasigma1914.org/',
    icon: 'globe',
    description: 'Phi Beta Sigma International Website',
  },
  member: {
    name: 'Member Portal',
    url: 'https://members.phibetasigma1914.org/imis15/pbsmember',
    icon: 'person',
    description: 'Bluprint Member Portal',
  },
  chapter: {
    name: 'Chapter Portal',
    url: 'https://thebluprint.phibetasigma1914.org/PBSICE',
    icon: 'people',
    description: 'Chapter Management Portal',
  },
};
```

### App Configuration

Key settings in `app.json`:

```json
{
  "expo": {
    "name": "PBS Bluprint",
    "slug": "pbs-bluprint",
    "ios": {
      "bundleIdentifier": "org.phibetasigma1914.bluprint"
    }
  }
}
```

## Features

### Navigation
- **Tab Bar**: Three-tab navigation with branded icons
- **WebView Controls**: Back, forward, refresh, and home buttons
- **Gesture Navigation**: iOS swipe-back gesture support

### User Experience
- **Persistent Sessions**: Login sessions maintained across app restarts
- **Safe Area Handling**: Proper display on notched iPhones
- **Loading Indicators**: Visual feedback during page loads

### Branding
- **Custom Header**: ΦΒΣ crest with fraternity name
- **Brand Colors**: Royal Blue (#164f90) throughout
- **Professional Design**: Consistent with PBS brand guidelines

## Troubleshooting

### "Unable to load page" Error

1. Check your internet connection
2. Verify the portal URL is accessible in Safari
3. Some corporate/university networks may block certain domains

### Xcode Build Fails

```bash
# Clean and reinstall pods
cd ios
rm -rf Pods Podfile.lock
pod install
cd ..

# Clean Xcode build
# In Xcode: Product > Clean Build Folder (Cmd+Shift+K)
```

### Signing Issues

1. Ensure you have a valid Apple Developer account
2. In Xcode, go to **Signing & Capabilities**
3. Select your team and let Xcode manage signing

### Expo Go Not Working

1. Update Expo Go to the latest version
2. Ensure your phone and computer are on the same network
3. Try restarting `npm start`

## App Store Submission

### Requirements

- Apple Developer Program membership ($99/year)
- App icons in all required sizes (generated from `assets/icon.png`)
- Privacy policy URL
- App Store screenshots

### Steps

1. Build production archive in Xcode
2. Upload to App Store Connect
3. Complete app metadata
4. Submit for review

## Contributing

This is an official Phi Beta Sigma Fraternity, Inc. application. For contributions or feature requests, contact the International Technology Committee.

## Support

- **Technical Issues**: technology@phibetasigma1914.org
- **Brand Questions**: branding@phibetasigma1914.org
- **General Inquiries**: (202) 726-5434

## License

Copyright © 2025 Phi Beta Sigma Fraternity, Inc. All rights reserved.

This application is proprietary software. Unauthorized reproduction, distribution, or modification is prohibited.

---

<p align="center">
  <strong>Phi Beta Sigma Fraternity, Inc.</strong><br/>
  Founded January 9, 1914 at Howard University<br/>
  Washington, D.C.<br/><br/>
  <em>"Brotherhood, Scholarship, Service"</em>
</p>
