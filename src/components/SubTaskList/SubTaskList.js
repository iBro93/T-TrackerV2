import React, { useState, useEffect } from "react";
import { Text, View, StyleSheet, SafeAreaView, ScrollView } from "react-native";
import SubTask from "../SubTask/SubTask";

const SubTaskList = (subtaskText) => {
  const [getsubtaskText, setSubtaskText] = useState([]);

  useEffect(() => {
    if (subtaskText !== undefined) {
      let lastSubtask = "";
      for (let x in subtaskText) {
        lastSubtask = subtaskText[x];
      }
      setSubtaskText(lastSubtask);
    }
  }, [subtaskText]);

  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.Middele_Section}>
        <ScrollView>
          {getsubtaskText.length === 0 ? (
            <Text>No subtasks</Text>
          ) : (
            getsubtaskText.map((item, index) => (
              <SubTask key={index} SubTaskText={item} />
            ))
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    flexDirection: "column",
  },

  Middele_Section: {
    paddingTop: 5,
    flex: 1,
    width: "auto",
    backgroundColor: "#FFFDF8",
  },
});

export default SubTaskList;
