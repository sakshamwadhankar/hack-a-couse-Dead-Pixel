# 🔄 Rebuild Android App with New Branding

## ✅ Android App Name Changed!

**Old:** AQUASYNERGY Driver
**New:** AquaSynergy Driver

---

## 📝 Files Updated

### Configuration Files
1. **frontend-driver/capacitor.config.json**
   - appId: com.deadpixel.aquasynergy.driver
   - appName: AquaSynergy Driver

2. **frontend-driver/public/manifest.json**
   - name: AquaSynergy Driver
   - short_name: AquaSynergy

3. **frontend-driver/index.html**
   - title: AquaSynergy Driver

### Android Files
4. **frontend-driver/android/app/src/main/res/values/strings.xml**
   - app_name: AquaSynergy Driver
   - package_name: com.deadpixel.aquasynergy.driver

5. **frontend-driver/android/app/src/main/assets/capacitor.config.json**
   - appId: com.deadpixel.aquasynergy.driver
   - appName: AquaSynergy Driver

6. **frontend-driver/android/app/src/main/assets/public/manifest.json**
   - name: AquaSynergy Driver

7. **frontend-driver/dist/manifest.json**
   - name: AquaSynergy Driver

---

## 🔧 Rebuild Steps

### Step 1: Rebuild Frontend
```bash
cd frontend-driver
npm run build
```

### Step 2: Sync with Android
```bash
npx cap sync android
```

### Step 3: Build New APK
```bash
cd android
./gradlew assembleDebug
```

### Step 4: Find New APK
```
Location: frontend-driver/android/app/build/outputs/apk/debug/app-debug.apk
```

---

## 📱 What Changed in the App

### App Name
- **Home Screen:** Shows "AquaSynergy Driver"
- **App Drawer:** Shows "AquaSynergy Driver"
- **Recent Apps:** Shows "AquaSynergy Driver"

### Package Name
- **Old:** com.deadpixel.AQUASYNERGY.driver
- **New:** com.deadpixel.aquasynergy.driver

### App Title
- **Login Screen:** "AquaSynergy Driver"
- **Assignments Screen:** "AquaSynergy Driver"
- **Browser Tab:** "AquaSynergy Driver"

---

## ⚠️ Important Notes

### Package Name Changed
The package name changed from `AQUASYNERGY` to `aquasynergy`. This means:

1. **New Installation Required**
   - Old app won't auto-update
   - Need to uninstall old app first
   - Then install new APK

2. **Data Will Be Lost**
   - Login credentials cleared
   - Need to login again
   - This is normal for package name change

3. **Different App ID**
   - Android sees it as a new app
   - Can have both installed (old + new)
   - But better to uninstall old one

---

## 🚀 Installation Instructions

### For Fresh Install:
```bash
# 1. Build the app
cd frontend-driver
npm run build
npx cap sync android
cd android
./gradlew assembleDebug

# 2. Install on device
adb install app/build/outputs/apk/debug/app-debug.apk
```

### If Old App Installed:
```bash
# 1. Uninstall old app
adb uninstall com.deadpixel.AQUASYNERGY.driver

# 2. Install new app
adb install app/build/outputs/apk/debug/app-debug.apk
```

### Manual Installation:
1. Copy APK to phone
2. Uninstall "AQUASYNERGY Driver" (if installed)
3. Install "app-debug.apk"
4. Open "AquaSynergy Driver"

---

## ✅ Verification Checklist

### After Rebuild:
- [ ] npm run build completed successfully
- [ ] npx cap sync android completed
- [ ] gradlew assembleDebug completed
- [ ] New APK created

### After Installation:
- [ ] App name shows "AquaSynergy Driver"
- [ ] Login screen shows "AquaSynergy Driver"
- [ ] Header shows "AquaSynergy Driver"
- [ ] Footer shows "© 2025 AquaSynergy"
- [ ] No "AQUASYNERGY" visible anywhere

### Functionality:
- [ ] Login works
- [ ] OTP received
- [ ] Assignments load
- [ ] Maps work
- [ ] Mark delivered works

---

## 📊 Build Output

### Expected Output:
```
BUILD SUCCESSFUL in 1m 30s
45 actionable tasks: 45 executed

APK Location:
frontend-driver/android/app/build/outputs/apk/debug/app-debug.apk

APK Size: ~3.5-4 MB
Package: com.deadpixel.aquasynergy.driver
Version: 1.0
```

---

## 🎯 Quick Commands

### Full Rebuild:
```bash
cd frontend-driver
npm run build && npx cap sync android && cd android && ./gradlew assembleDebug
```

### Just Sync (if only config changed):
```bash
cd frontend-driver
npx cap sync android
```

### Just Build APK (if Android code changed):
```bash
cd frontend-driver/android
./gradlew assembleDebug
```

---

## 🐛 Troubleshooting

### Build Fails?
```bash
# Clean and rebuild
cd frontend-driver/android
./gradlew clean
./gradlew assembleDebug
```

### Sync Fails?
```bash
# Remove and re-add Android
cd frontend-driver
npx cap remove android
npx cap add android
npx cap sync android
```

### APK Won't Install?
```bash
# Uninstall old version first
adb uninstall com.deadpixel.AQUASYNERGY.driver
adb uninstall com.deadpixel.aquasynergy.driver

# Then install fresh
adb install app/build/outputs/apk/debug/app-debug.apk
```

---

## 📱 App Info

### New App Details:
- **Name:** AquaSynergy Driver
- **Package:** com.deadpixel.aquasynergy.driver
- **Version:** 1.0
- **Min SDK:** 22 (Android 5.0)
- **Target SDK:** 34 (Android 14)

### Features:
- ✅ Driver login with OTP
- ✅ View assignments
- ✅ Google Maps navigation
- ✅ Mark deliveries complete
- ✅ Real-time updates

---

## 🎨 Branding Summary

### Everywhere "AquaSynergy" Appears:
1. App icon label (home screen)
2. App drawer name
3. Recent apps list
4. Login screen title
5. Assignments header
6. Browser tab title
7. About/settings (if any)
8. Notifications (if any)

### No More "AQUASYNERGY":
- ✅ All UI updated
- ✅ All config files updated
- ✅ All manifest files updated
- ✅ Package name updated

---

## 🎉 Success!

After rebuilding and installing:
- App shows as "AquaSynergy Driver"
- All functionality works
- New branding throughout
- Professional appearance

---

**Ready to rebuild? Run the commands above! 🚀**

**Note:** Remember to uninstall old "AQUASYNERGY Driver" app first!
