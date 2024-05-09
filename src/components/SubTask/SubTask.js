import React, { useState } from "react";
import { Text, View, StyleSheet } from "react-native";
import CheckBox from "../CheckBox/CheckBox";
//import moment from "moment";
import {
  MaterialIcons,
  Feather,
  FontAwesome6,
  MaterialCommunityIcons,
} from "@expo/vector-icons";

const SubTask = ({ SubTaskText }) => {
  const [isSelected, setSelection] = useState(false);

  return (
    <View style={styles.root}>
      <View style={styles.SelectIcon}>
        <CheckBox
          isChecked={isSelected}
          onCheck={() => setSelection(!isSelected)}
          Size={20}
          Color={"#70b4ff"}
          RingColor={"#4e7db2"}
        />
      </View>
      <View style={styles.Task_Section}>
        <Text style={styles.title}>{SubTaskText}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flexDirection: "row",
    width: "auto",
    height: 45,
    flexShrink: 0,
    borderRadius: 10,
    margin: 3,
    borderBlockColor: "black",
    borderWidth: 1,
    backgroundColor: "gainsboro",
  },
  SelectIcon: {
    flex: 0.1,
    justifyContent: "center",
    flexDirection: "row",
  },
  Task_Section: {
    flex: 0.9,
    justifyContent: "center",
  },
  title: {
    fontSize: 18,
    color: "steelblue",
  },
});

export default SubTask;
