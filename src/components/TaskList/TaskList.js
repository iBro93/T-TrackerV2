import React, { useState } from "react";
import { Text, View, StyleSheet, SafeAreaView, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Task from "../Task";
import { AntDesign } from "@expo/vector-icons";

const TaskList = ({ Title, data }) => {
  const [isArrowDown, setArrowDirection] = useState(true);
  const [isListVisible, setListVisible] = useState(true);

  const toggleListVisibility = () => {
    setListVisible(!isListVisible);
    setArrowDirection(!isArrowDown);
  };

  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.Middele_Section}>
        <Text style={{ margin: 5 }} onPress={toggleListVisibility}>
          {Title + ": "}
          <AntDesign
            name={isArrowDown ? "caretdown" : "caretup"}
            size={18}
            color="black"
          />{" "}
        </Text>
        {isListVisible && (
          <ScrollView>
            <Task
              TaskText={"TEST Task"}
              Catagory={"Home"}
              Date={"11.09.2001"}
              Time={"00:00"}
              Priority={"Low"}
            />
          </ScrollView>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    flexDirection: "column",
    backgroundColor: "#FFFDF8",
  },

  Middele_Section: {
    flex: 1,
    width: "auto",
    marginBottom: 5,
  },
});

export default TaskList;
