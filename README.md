# webview-notify-hls

🚀 Usage
WebView Screen
View the embedded website

Tap "Success Notification" to schedule a success notification

Tap "Reminder Notification" to schedule a reminder notification

Notifications will appear after a 3-second delay

Video Screen
Watch the HLS video stream

Use the custom controls:

Play/Pause button

Seek slider

Volume mute toggle

Fullscreen button

Tap the video to show/hide controls

📋 Requirements Met
Core Features
✅ WebView embedding a website

✅ Two distinct notification types with delay

✅ Video player with HLS support

✅ Navigation between screens

Bonus Features
✅ Notification when WebView finishes loading

✅ Notification opens Video Player when tapped

✅ Custom video controls (play/pause, seek, mute)

✅ Clean UI with responsive design

⚠️ Important Notes
Notifications have limited functionality in Expo Go. For full notification capabilities, use a development build.

The app uses the modern expo-video package instead of the deprecated expo-av.

🎨 UI Components
WebViewScreen: Contains WebView and notification buttons

VideoScreen: Video player with custom controls

Tab Navigation: Bottom tabs for switching between screens

🔧 Technical Implementation
Notifications
Uses Expo Notifications API

Notifications scheduled with 3-second delay

Handles notification permissions

Video Player
Uses Expo Video for HLS playback

Custom controls built with React Native components

Fullscreen support

WebView
React Native WebView for embedding content

Load event handling for notifications
