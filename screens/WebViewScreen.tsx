import React, { useRef, useState } from "react";
import { View, Button, StyleSheet, Text, TouchableOpacity } from "react-native";
import { WebView } from "react-native-webview";
import * as Notifications from "expo-notifications";

const WebViewScreen = ({}) => {
  const webViewRef = useRef(null);
  const [loading, setLoading] = useState(true);

  const triggerNotification = async (type: any) => {
    let title, body;

    if (type === "success") {
      title = "Success!";
      body = "Your action was completed successfully.";
    } else {
      title = "Reminder";
      body = "Don't forget to check out our video section!";
    }

    // Schedule notification with 3-second delay
    await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
        data: { screen: "Video" }, // Data to navigate to Video screen
      },
      trigger: { seconds: 3 } as any,
    });
  };

  const handleLoadEnd = () => {
    setLoading(false);
    // Bonus: Send notification when WebView finishes loading
    Notifications.scheduleNotificationAsync({
      content: {
        title: "Page Loaded",
        body: "The webpage has finished loading successfully!",
      },
      trigger: { seconds: 2 } as any,
    });
  };

  return (
    <View style={styles.container}>
      <WebView
        ref={webViewRef}
        source={{ uri: "https://reactnative.dev/" }}
        style={styles.webview}
        onLoadEnd={handleLoadEnd}
        startInLoadingState={true}
      />

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          onPress={() => triggerNotification("success")}
          style={styles.btn}
        >
          <Text style={styles.buttonText}>Trigger Success Notification</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => triggerNotification("reminder")}
          style={styles.btn}
        >
          <Text style={styles.buttonText}>Trigger Reminder Notification</Text>
        </TouchableOpacity>
      </View>

      {loading && <Text style={styles.loadingText}>Loading webpage...</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  webview: {
    flex: 1,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    padding: 10,
    backgroundColor: "#f0f0f0",
    flexWrap: "wrap",
  },
  btn: {
    backgroundColor: "green",
    padding: 10,
    borderRadius: 5,
    marginBottom: 5,
  },
  buttonText: { color: "white", textAlign: "center" },
  loadingText: {
    textAlign: "center",
    padding: 10,
    backgroundColor: "#f0f0f0",
  },
});

export default WebViewScreen;
