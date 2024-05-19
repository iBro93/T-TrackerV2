import React, { useState } from "react";
import { StatusBar } from "expo-status-bar";
import { StyleSheet } from "react-native";
import "expo-dev-client";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import MainScreens from "./src/navigation/MainScreens";
import SideMenuNavi from "./src/navigation/SideMenuNavi";
import { NavigationContainer } from "@react-navigation/native";
import AuthenticationNavi from "./src/navigation/AuthenticationNavi";
import { UserContextLogIn } from "./src/user";

export default function App() {
  const [user, setUser] = useState(null);
  return (
    <GestureHandlerRootView style={styles.container}>
      <StatusBar style="auto" />
      <UserContextLogIn.Provider value={{ user, setUser }}>
        <NavigationContainer>
          {user ? <SideMenuNavi /> : <AuthenticationNavi />}
        </NavigationContainer>
      </UserContextLogIn.Provider>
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
