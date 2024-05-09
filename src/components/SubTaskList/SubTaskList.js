import React, { useState } from "react";
import { Text, View, StyleSheet, SafeAreaView, ScrollView } from "react-native";
import Task from "../Task";
import { AntDesign } from "@expo/vector-icons";
import SubTask from "../SubTask/SubTask";
import BlueButton from "../BlueButton";

const SubTaskList = () => {
  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.Middele_Section}>
        <ScrollView>
          <SubTask SubTaskText="Sub Task 1" />
          <SubTask SubTaskText="Sub Task 1" />
          <SubTask SubTaskText="Sub Task 1" />
          <SubTask SubTaskText="Sub Task 1" />
          <SubTask SubTaskText="Sub Task 1" />
          <SubTask SubTaskText="Sub Task 1" />
          <SubTask SubTaskText="Sub Task 1" />
          <SubTask SubTaskText="Sub Task 1" />
          <SubTask SubTaskText="Sub Task 1" />
          <SubTask SubTaskText="Sub Task 1" />
          <SubTask SubTaskText="Sub Task 1" />
          <SubTask SubTaskText="Sub Task 1" />
          <SubTask SubTaskText="Sub Task 1" />
          <SubTask SubTaskText="Sub Task 1" />
          <SubTask SubTaskText="Sub Task 1" />
          <SubTask SubTaskText="Sub Task 1" />
          <SubTask SubTaskText="Sub Task 1" />
          <SubTask SubTaskText="Sub Task 1" />
          <SubTask SubTaskText="Sub Task 1" />
          <SubTask SubTaskText="Sub Task 1" />
          <SubTask SubTaskText="Sub Task 1" />
        </ScrollView>
        <BlueButton
          ButtonText="Add Sub Task"
          Width={"20%"}
          Position={"absolute"}
          iconName="plus"
          Aligning={"flex-end"}
          Bottom={5}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: {
    //paddingTop: 20,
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
