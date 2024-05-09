import React from "react";
import { Text, View, StyleSheet, Alert, ScrollView } from "react-native";
import { AntDesign } from "@expo/vector-icons";
import NotificationCard from "../../components/NotificationCard";

const NotificationScreen = () => {
  return (
    <View style={styles.root}>
      <ScrollView style={{ flex: 0.85 }}>
        <NotificationCard
          Title="Task 1"
          Time="10:00 PM"
          Description="Description 1"
        />
        <NotificationCard
          Title="Task 1"
          Time="10:00 PM"
          Description="Description 1"
        />
        <NotificationCard
          Title="Task 1"
          Time="10:00 PM"
          Description="Description 1"
        />
        <NotificationCard
          Title="Task 1"
          Time="10:00 PM"
          Description="Description 1"
        />
        <NotificationCard
          Title="Task 1"
          Time="10:00 PM"
          Description="Description 1"
        />
        <NotificationCard
          Title="Task 1"
          Time="10:00 PM"
          Description="Description 1"
        />
        <NotificationCard
          Title="Task 1"
          Time="10:00 PM"
          Description="Description 1"
        />
        <NotificationCard
          Title="Task 1"
          Time="10:00 PM"
          Description="Description 1"
        />
        <NotificationCard
          Title="Task 1"
          Time="10:00 PM"
          Description="Description 1"
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "stretch",
    justifyContent: "center",
    paddingTop: 3,
  },
  Top: {
    flex: 0.15,
    paddingLeft: 10,
    margin: 5,
    justifyContent: "center",
    alignItems: "flex-start",
  },
});

export default NotificationScreen;
