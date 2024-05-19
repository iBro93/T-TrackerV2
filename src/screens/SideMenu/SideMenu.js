import React, { useState } from "react";
import { Alert, StyleSheet, Text, View, Pressable } from "react-native";
import { AntDesign, FontAwesome6, Ionicons } from "@expo/vector-icons";
import { MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { TouchableOpacity } from "react-native-gesture-handler";
import { UserContextLogIn } from "../../user";
import { useContext } from "react";

const SideMenu = () => {
  const { user } = useContext(UserContextLogIn);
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
          <Text style={{ paddingLeft: 10, fontSize: 22 }}>{user.email}</Text>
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
          <View style={styles.Categories}>
            <MaterialCommunityIcons name="shape-plus" size={24} color="black" />
            <Text style={{ paddingLeft: 10, fontSize: 18, marginRight: 5 }}>
              Categories
            </Text>
          </View>
          <View style={{ paddingLeft: 18 }}>
            <Pressable
              style={{
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <MaterialCommunityIcons name="account" size={24} color="black" />
              <Text> Personal</Text>
            </Pressable>
            <Pressable
              style={{
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <MaterialCommunityIcons
                name="briefcase"
                size={24}
                color="black"
              />
              <Text> Work</Text>
            </Pressable>
            <Pressable
              style={{
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <MaterialCommunityIcons
                name="book-open-variant"
                size={24}
                color="black"
              />
              <Text> Study</Text>
            </Pressable>
            <Pressable
              style={{
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <MaterialCommunityIcons name="cart" size={24} color="black" />
              <Text> Shopping</Text>
            </Pressable>
            <Pressable
              style={{
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <MaterialCommunityIcons
                name="dots-horizontal"
                size={24}
                color="black"
              />
              <Text> Others</Text>
            </Pressable>
          </View>
        </View>
        <View>
          <View style={styles.Priority}>
            <MaterialCommunityIcons
              name="arrow-split-horizontal"
              size={24}
              color="black"
            />
            <Text style={{ paddingLeft: 10, fontSize: 18, marginRight: 5 }}>
              Priority
            </Text>
          </View>
          <View style={{ paddingLeft: 16 }}>
            <Pressable
              style={{
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <MaterialIcons
                name="keyboard-double-arrow-up"
                size={24}
                color="#c61010"
              />
              <Text style={{ paddingLeft: 5 }}>High</Text>
            </Pressable>
            <Pressable
              style={{
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <FontAwesome6 name="equals" size={22} color="#D0B85D" />
              <Text style={{ paddingLeft: 5 }}>Medium</Text>
            </Pressable>
            <Pressable
              style={{
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <MaterialIcons
                name="keyboard-double-arrow-down"
                size={24}
                color="#62b13d"
              />
              <Text style={{ paddingLeft: 5 }}>Low</Text>
            </Pressable>
            <Pressable
              style={{
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <FontAwesome6 name="minus" size={22} color="#000000" />

              <Text style={{ paddingLeft: 5 }}>No Priority</Text>
            </Pressable>
          </View>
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
  },
  Priority: {
    height: 50,
    justifyContent: "flex-start",
    alignItems: "center",
    flexDirection: "row",
    paddingLeft: 10,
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
