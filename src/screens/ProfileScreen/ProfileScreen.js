import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { AntDesign, MaterialIcons, FontAwesome6 } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

const ProfileScreen = () => {
  const navigation = useNavigation();

  const onPressBack = () => {
    navigation.goBack();
  };
  const onPressLogout = () => {
    navigation.navigate("LogInScreen");
  };
  return (
    <View style={styles.root}>
      <View
        style={{
          flex: 0.3,
          paddingTop: 15,
          justifyContent: "flex-start",
          alignItems: "center",
        }}
      >
        <FontAwesome6 name="circle-user" size={70} color="black" />
        <Text style={{ paddingTop: 10, fontSize: 24 }}>UserName</Text>
      </View>
      <View
        style={{
          flex: 0.3,
          paddingTop: 15,
          justifyContent: "flex-start",
          alignItems: "center",
        }}
      >
        <Text style={{ paddingTop: 10, fontSize: 18 }}>User full name</Text>
        <Text style={{ paddingTop: 10, fontSize: 18 }}>Date of birth</Text>
        <Text style={{ paddingTop: 10, fontSize: 18 }}>Email Address</Text>
      </View>
      <View
        style={{
          flex: 0.3,
          paddingBottom: 20,
          justifyContent: "flex-end",
          alignItems: "center",
        }}
      >
        <Text style={{ paddingTop: 10, fontSize: 16, color: "#c61010" }}>
          Delete account
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingTop: 20,
    backgroundColor: "#FFFDF8",
  },
  Top: {
    flex: 0.12,
    justifyContent: "space-between",
    flexDirection: "row",
    marginHorizontal: 10,
    alignItems: "center",
  },
});
export default ProfileScreen;
