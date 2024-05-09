import React from "react";
import { Text, View, StyleSheet, Alert } from "react-native";
import { AntDesign } from "@expo/vector-icons";

const NotificationCard = ({ Title, Time, Description }) => {
  return (
    <View style={styles.root}>
      <View style={styles.Top_Section}>
        <Text>
          Overdue Task: {Title + "\n"}
          <Text>Due: {Time + "\n\n"}</Text>
          <Text>Complete it soon to stay on track!</Text>
        </Text>
      </View>
      <View style={styles.Bottom_Section}>
        <Text
          style={{ color: "skyblue" }}
          onPress={() => Alert.alert("MARK Pressed")}
        >
          MARK AS DONE
        </Text>
        <Text
          style={{ color: "green" }}
          onPress={() => Alert.alert(" Snooze Pressed")}
        >
          SNOOZE
        </Text>
        <Text
          style={{ color: "red" }}
          onPress={() => Alert.alert("Delete Pressed")}
        >
          DELETE
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    //padding: 5,
    margin: 5,
    width: "auto",
    height: 150,
    shadowColor: "grey",
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 10 },
    backgroundColor: "#f2e9da",
    flexDirection: "column",
    borderRadius: 10,
  },
  Top_Section: {
    padding: 20,
    width: "auto",
    shadowColor: "grey",
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 10 },
    flex: 0.7,
    flexDirection: "column",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },

  Title: {
    fontSize: 20,
    fontWeight: "bold",
  },
  Time: {
    fontSize: 10,
  },
  Bottom_Section: {
    padding: 5,
    width: "auto",
    height: 55,
    shadowColor: "grey",
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 10 },
    flex: 0.3,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },
  Description: {
    fontSize: 15,
  },
});

export default NotificationCard;
