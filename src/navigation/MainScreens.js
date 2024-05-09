import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import TaskScreen from "../screens/TaskScreen";
import { Entypo } from "@expo/vector-icons";
import { Alert } from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";

const MainScreens = () => {
  const Stack = createNativeStackNavigator();
  const onPressDots = () => {
    Alert.alert("Dots pressed");
  };
  return (
    <Stack.Navigator initialRouteName="HomeScreen">
      <Stack.Screen name="HomeScreen" component={HomeScreen} />
      <Stack.Screen
        name="TaskScreen"
        component={TaskScreen}
        options={{
          headerRight: () => (
            <TouchableOpacity onPress={onPressDots}>
              <Entypo name="dots-three-vertical" size={22} color="black" />
            </TouchableOpacity>
          ),
        }}
      />
    </Stack.Navigator>
  );
};

export default MainScreens;
