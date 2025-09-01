import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import {
  BottomTabScreenProps,
  createBottomTabNavigator,
} from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import * as Notifications from "expo-notifications";
import WebViewScreen from "./screens/WebViewScreen";
import VideoScreen from "./screens/VideoScreen";

export type RootTabParamList = {
  WebView: undefined;
  Video: undefined;
};
type TabScreenOptionsProps = {
  route: BottomTabScreenProps<
    RootTabParamList,
    keyof RootTabParamList
  >["route"];
};
Notifications.setNotificationHandler({
  handleNotification: async () =>
    ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    } as any),
});

const Tab = createBottomTabNavigator<RootTabParamList>();

export default function App() {
  useEffect(() => {
    // Request notification permissions on app start
    (async () => {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== "granted") {
        alert("You need to enable permissions to receive notifications");
      }
    })();
  }, []);

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }: TabScreenOptionsProps) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;

            if (route.name === "WebView") {
              iconName = focused ? "browsers" : "browsers-outline";
            } else if (route.name === "Video") {
              iconName = focused ? "play-circle" : "play-circle-outline";
            }

            return (
              <Ionicons name={iconName as any} size={size} color={color} />
            );
          },
          tabBarActiveTintColor: "tomato",
          tabBarInactiveTintColor: "gray",
        })}
      >
        <Tab.Screen name="WebView" component={WebViewScreen} />
        <Tab.Screen name="Video" component={VideoScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
