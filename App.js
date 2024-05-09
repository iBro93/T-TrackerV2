import React from "react";
import { StatusBar } from "expo-status-bar";
import { StyleSheet } from "react-native";
import "expo-dev-client";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import MainScreens from "./src/navigation/MainScreens";
import SideMenuNavi from "./src/navigation/SideMenuNavi";
import { NavigationContainer } from "@react-navigation/native";
import AuthenticationNavi from "./src/navigation/AuthenticationNavi";

export default function App() {
  return (
    <GestureHandlerRootView style={styles.container}>
      <StatusBar style="auto" />
      <NavigationContainer>
        <SideMenuNavi />
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "stretch",
    justifyContent: "center",
    backgroundColor: "#FFFDF8",
    paddingTop: 30,
  },
});
