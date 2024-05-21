import React from "react";
import { useNavigation } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import HomeScreen from "../screens/HomeScreen";
import ProfileScreen from "../screens/ProfileScreen";
import NotificationScreen from "../screens/NotificationScreen";
import SideMenu from "../screens/SideMenu";
import InputField from "../components/InputField";
import { View, Alert } from "react-native";
import { MaterialIcons, Entypo } from "@expo/vector-icons";
import { TouchableOpacity } from "react-native-gesture-handler";
import TaskScreen from "../screens/TaskScreen";
import NewTask from "../screens/NewTask";
import { UserContextLogIn } from "../user";
import { useContext } from "react";
import EditTask from "../screens/EditTask";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { auth } from "../firebase/firebaseConfig";

const SideMenuNavi = () => {
  const navigator = useNavigation();

  const { setUser } = useContext(UserContextLogIn);
  const onPressLogout = async () => {
    try {
      // Clear user info from AsyncStorage
      await AsyncStorage.removeItem("user");

      // Sign out from Firebase
      await auth.signOut();

      // Update user context
      setUser(null);
    } catch (error) {
      console.log("Error logging out: ", error);
      Alert.alert(
        "Error",
        "An error occurred while logging out. Please try again."
      );
    }
  };

  const Drawer = createDrawerNavigator();
  const onPressDots = () => {
    Alert.alert("Dots pressed");
  };
  const onPressDotsTask = () => {
    Alert.alert("Task Options", "What would you like to do with this task?", [
      {
        text: "Edit",
        onPress: () => {
          navigator.navigate("EditTask");
        },
      },
      {
        text: "Delete",
        onPress: () => {
          // Code to handle deleting the task
        },
        style: "destructive",
      },
      {
        text: "Cancel",
        style: "cancel",
      },
    ]);
  };

  return (
    <Drawer.Navigator drawerContent={(props) => <SideMenu />}>
      <Drawer.Screen
        name="HomeScreen"
        component={HomeScreen}
        options={{
          headerTitle: " ",

          headerStyle: {
            backgroundColor: "#f2e9da",
          },

          headerTitle: () => (
            <View
              style={{
                alignSelf: "flex-end",
                alignItems: "flex-end",
                flexDirection: "row",
                width: "100%",
                backgroundColor: "#f2e9da",
              }}
            >
              <InputField placeholder={"Search"} width={"95%"} />
            </View>
          ),
        }}
      />
      <Drawer.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          headerStyle: {
            backgroundColor: "#f2e9da",
          },
          headerRight: () => (
            <TouchableOpacity
              onPress={onPressLogout}
              style={{ paddingRight: 12 }}
            >
              <MaterialIcons
                name="logout"
                size={26}
                color="#c61010"
                onPress={onPressLogout}
              />
            </TouchableOpacity>
          ),
        }}
      />
      <Drawer.Screen
        name="Notifications"
        component={NotificationScreen}
        options={{
          headerStyle: {
            backgroundColor: "#f2e9da",
          },
          headerRight: () => (
            <TouchableOpacity
              onPress={onPressDots}
              style={{ paddingRight: 12 }}
            >
              <Entypo name="dots-three-vertical" size={24} color="black" />
            </TouchableOpacity>
          ),
        }}
      />
      <Drawer.Screen
        name="TaskScreen"
        component={TaskScreen}
        options={{
          headerStyle: {
            backgroundColor: "#f2e9da",
          },
          headerRight: () => (
            <TouchableOpacity
              onPress={onPressDotsTask}
              style={{ paddingRight: 12 }}
            >
              <Entypo name="dots-three-vertical" size={24} color="black" />
            </TouchableOpacity>
          ),
        }}
      />
      <Drawer.Screen
        name="NewTask"
        component={NewTask}
        options={{
          headerStyle: {
            backgroundColor: "#f2e9da",
          },
        }}
      />
      <Drawer.Screen
        name="EditTask"
        component={EditTask}
        options={{
          headerStyle: {
            backgroundColor: "#f2e9da",
          },
        }}
      />
    </Drawer.Navigator>
  );
};

export default SideMenuNavi;
