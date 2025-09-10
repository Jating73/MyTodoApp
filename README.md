# 🚀 React Native App - Beginner Setup Guide

This is a **React Native** project bootstrapped using [`@react-native-community/cli`](https://github.com/react-native-community/cli).

## ✅ Prerequisites (Before running the app)

1. **Install Node.js**  
   Download and install from: [https://nodejs.org](https://nodejs.org)

2. **Install React Native CLI**

   ```bash
   npm install -g react-native-cli
   ```

3. **Install Android Studio (for Android development)**  
   Download from: [https://developer.android.com/studio](https://developer.android.com/studio)  
   During installation, make sure to install:

   - Android SDK
   - Android SDK Platform
   - Android Virtual Device (AVD) Manager

4. **Set up Android Emulator**

   - Open Android Studio → More Actions → AVD Manager
   - Create a new Virtual Device (e.g., Pixel 5)
   - Start the emulator before running the app

5. **For iOS Development (macOS only)**
   - Install Xcode from the Mac App Store
   - Install CocoaPods (if not already installed):
     ```bash
     sudo gem install cocoapods
     ```

---

## ✅ Steps to Run the App

### Step 1: Clone the Project

```bash
git clone https://github.com/Jating73/MyTodoApp.git
cd MyTodoApp
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Start the Metro Bundler

```bash
npm start
```

### Step 4: Run the App

#### For Android

1. Make sure the Android Emulator is running
2. In a new terminal, run:
   ```bash
   npm run android
   ```

#### For iOS (macOS only)

1. First time only: Install CocoaPods dependencies
   ```bash
   cd ios
   pod install
   cd ..
   ```
2. Run the app:
   ```bash
   npm run ios
   ```

---

## ✅ Modify Your App

- Open `App.js` and make your changes
- Fast Refresh automatically updates the app when you save

---

## ✅ Troubleshooting

- Ensure Android Emulator or a real Android device is running before `npm run android`
- Ensure CocoaPods and `pod install` are done properly for iOS
- For official troubleshooting docs, visit: [https://reactnative.dev/docs/troubleshooting](https://reactnative.dev/docs/troubleshooting)

---

🎉 Congratulations! Your React Native app is up and running 🚀  
👉 Learn more at [https://reactnative.dev/docs/getting-started](https://reactnative.dev/docs/getting-started)
