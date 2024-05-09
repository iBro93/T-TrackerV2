import React, { useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import { AntDesign, FontAwesome6, Ionicons } from "@expo/vector-icons";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { TouchableOpacity } from "react-native-gesture-handler";

const SideMenu = () => {
  const navigation = useNavigation();
  const [isArrowDown, setArrowDirection] = useState(true);

  const toggleListVisibility = () => {
    setArrowDirection(!isArrowDown);
  };

  const onPressNotifications = () => {
    navigation.navigate("Notifications");
  };

  const onPressProfile = () => {
    navigation.navigate("Profile");
  };
  const onPressHome = () => {
    navigation.navigate("HomeScreen");
  };

  const onPressSettings = () => {
    Alert.alert("Settings screen is not implemented yet.");
  };

  return (
    <View style={styles.root}>
      <View>
        <TouchableOpacity onPress={onPressProfile} style={styles.User}>
          <FontAwesome6 name="circle-user" size={65} color="black" />
          <Text style={{ paddingLeft: 10, fontSize: 22 }}>UserName</Text>
        </TouchableOpacity>
      </View>

      <View>
        <TouchableOpacity onPress={onPressHome} style={styles.Home}>
          <Ionicons name="home-outline" size={24} color="black" />
          <Text style={{ paddingLeft: 10, fontSize: 18 }}>Home</Text>
        </TouchableOpacity>
      </View>
      <View>
        <TouchableOpacity
          onPress={onPressNotifications}
          style={styles.Notification}
        >
          <MaterialCommunityIcons name="bell-outline" size={26} color="black" />
          <Text style={{ paddingLeft: 10, fontSize: 18 }}>Notifications</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.ListSection}>
        <View>
          <TouchableOpacity
            style={styles.Categories}
            onPress={toggleListVisibility}
          >
            <MaterialCommunityIcons name="shape-plus" size={24} color="black" />

            <Text style={{ paddingLeft: 10, fontSize: 18, marginRight: 5 }}>
              Categories
            </Text>
            <AntDesign
              name={isArrowDown ? "caretdown" : "caretup"}
              size={16}
              color="black"
            />
          </TouchableOpacity>
        </View>
        <View>
          <TouchableOpacity
            style={styles.Priority}
            onPress={toggleListVisibility}
          >
            <MaterialCommunityIcons
              name="arrow-split-horizontal"
              size={24}
              color="black"
            />

            <Text style={{ paddingLeft: 10, fontSize: 18, marginRight: 5 }}>
              Priority
            </Text>
            <AntDesign
              name={isArrowDown ? "caretdown" : "caretup"}
              size={16}
              color="black"
            />
          </TouchableOpacity>
        </View>
      </View>
      <View>
        <TouchableOpacity onPress={onPressSettings} style={styles.Settings}>
          <Ionicons name="settings-outline" size={24} color="black" />
          <Text style={{ paddingLeft: 10, fontSize: 18 }}>Settings</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    height: 1,
    flexDirection: "column",
    justifyContent: "flex-start",
  },
  Home: {
    height: 50,
    justifyContent: "flex-start",
    alignItems: "center",
    flexDirection: "row",
    paddingLeft: 10,
    // backgroundColor: "lightblue",
  },
  User: {
    height: 200,
    flexDirection: "row",
    paddingLeft: 10,
    justifyContent: "flex-start",
    alignItems: "flex-end",
    // backgroundColor: "lightblue",
    paddingBottom: 10,
  },
  Notification: {
    height: 50,
    //      paddingTop: 15,
    justifyContent: "flex-start",
    alignItems: "center",
    paddingLeft: 10,
    // backgroundColor: "yellow",
    flexDirection: "row",
  },
  Categories: {
    height: 50,
    justifyContent: "flex-start",
    alignItems: "center",
    flexDirection: "row",
    paddingLeft: 10,
    // backgroundColor: "cyan",
  },
  Priority: {
    height: 50,
    justifyContent: "flex-start",
    flexDirection: "row",
    paddingLeft: 10,
    //backgroundColor: "green",
    alignItems: "center",
  },
  Settings: {
    height: 50,
    paddingLeft: 10,
    justifyContent: "flex-start",
    alignItems: "center",
    flexDirection: "row",
    //backgroundColor: "darkgray",
  },
  ListSection: {
    height: 487,
    //backgroundColor: "lightgreen",
  },
});
export default SideMenu;
