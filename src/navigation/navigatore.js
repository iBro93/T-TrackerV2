import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import TaskScreen from "../screens/TaskScreen";
import MainScreens from "./MainScreens";

const Stack = createNativeStackNavigator();

const navigator = () => {
  return (
    <NavigationContainer>
      <MainScreens />
    </NavigationContainer>
  );
};

export default navigator;
