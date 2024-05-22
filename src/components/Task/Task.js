import React, { useState } from "react";
import { Text, View, StyleSheet } from "react-native";
import CheckBox from "../CheckBox/CheckBox";
import { useNavigation } from "@react-navigation/native";
import {
  MaterialIcons,
  FontAwesome6,
  MaterialCommunityIcons,
} from "@expo/vector-icons";

const Task = ({
  TaskText,
  Date,
  Priority,
  Catagory,
  Reminder,
  Discription,
  Repeat,
}) => {
  const [isSelected, setSelection] = useState(false);
  const navigation = useNavigation();

  // navigate to the TaskScreen when a task is pressed and pass the task data.

  /*   const DateAndTime = Date.split("T");
  const Datef = DateAndTime[0];
  const Timef = DateAndTime[1].split(":"); */

  // Icon for the reminder, description, and repeat
  if (Reminder.length > 0) {
    var iconNameR = {
      name: "alarm",
      color: "black",
      librarry: MaterialIcons,
    };
  } else {
    var iconNameR = {
      name: "alarm-off",
      color: "black",
      librarry: MaterialIcons,
    };
  }

  if (Discription.length > 0) {
    var iconNameD = {
      name: "note-outline",
      color: "black",
      librarry: MaterialCommunityIcons,
    };
  } else {
    var iconNameD = {
      name: "note-off-outline",
      color: "black",
      librarry: MaterialCommunityIcons,
    };
  }

  if (Repeat.length > 0) {
    var iconNameRR = {
      name: "repeat",
      color: "black",
      librarry: MaterialCommunityIcons,
    };
  } else {
    var iconNameRR = {
      name: "repeat-off",
      color: "black",
      librarry: MaterialCommunityIcons,
    };
  }

  if (Priority === "High") {
    var iconName = {
      name: "keyboard-double-arrow-up",
      color: "#c61010",
      librarry: MaterialIcons,
    };
  } else if (Priority === "Medium") {
    var iconName = {
      name: "equals",
      color: "#D0B85D",
      librarry: FontAwesome6,
    };
  } else if (Priority === "Low") {
    var iconName = {
      name: "keyboard-double-arrow-down",
      color: "#62b13d",
      librarry: MaterialIcons,
    };
  } else
    var iconName = { name: "minus", color: "#000000", librarry: FontAwesome6 };

  return (
    <View style={styles.root}>
      <View style={styles.SelectIcon}>
        <CheckBox
          isChecked={isSelected}
          onCheck={() => setSelection(!isSelected)}
          Size={24}
        />
      </View>
      <View style={styles.Task_Section}>
        <View style={styles.section_2_Top}>
          <View style={styles.section_2_Top_Left}>
            <Text style={styles.title}>{TaskText}</Text>
          </View>
          <View style={styles.section_2_Top_Right}>
            <Text>{Catagory}</Text>
          </View>
        </View>

        <View style={styles.Bottom_Section}>
          <View style={styles.Date_Time_Section}>
            <Text style={{ fontWeight: "600" }}>
              {"Date: " + Date.toLocaleDateString() + "     "}
            </Text>
            <Text style={{ fontWeight: "600" }}>
              {"Time: " + Date.toLocaleTimeString().slice(0, 5)}
            </Text>
          </View>
          <View style={styles.Icone_Section}>
            {iconNameR && (
              <iconNameR.librarry
                name={iconNameR.name}
                size={16}
                color={iconNameR.color}
                paddingLeft={5}
              />
            )}
            {iconNameD && (
              <iconNameD.librarry
                name={iconNameD.name}
                size={16}
                color={iconNameD.color}
                paddingLeft={5}
              />
            )}
            {iconNameRR && (
              <iconNameRR.librarry
                name={iconNameRR.name}
                size={16}
                color={iconNameRR.color}
                paddingLeft={5}
              />
            )}
          </View>
        </View>
      </View>
      <View style={styles.section_3}>
        <Text style={{ fontWeight: "600" }}>Priority:</Text>
        {iconName && (
          <iconName.librarry
            name={iconName.name}
            size={22}
            color={iconName.color}
            paddingLeft={5}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flexDirection: "row",
    width: "auto",
    height: 60,
    flexShrink: 0,
    borderRadius: 10,
    backgroundColor: "#fff7e5",
    marginBottom: 15,
    borderColor: "black",
    borderWidth: 1,
  },
  SelectIcon: {
    flex: 1,
    justifyContent: "center",
    flexDirection: "row",
  },
  Task_Section: {
    flex: 4.5,
    paddingLeft: 5,
  },
  Bottom_Section: {
    flex: 0.5,
    flexDirection: "row",
  },
  Date_Time_Section: {
    flexDirection: "row",
    flex: 0.7,
    justifyContent: "flex-start",
    alignItems: "flex-end",
    paddingBottom: 5,
  },
  Icone_Section: {
    flex: 0.3,
    justifyContent: "center",
    paddingTop: 3,
    alignItems: "flex-start",
    flexDirection: "row",
  },

  section_2_Top: {
    flex: 0.5,
    flexDirection: "row",
    paddingTop: 5,
  },
  section_2_Top_Left: {
    flex: 0.7,
  },
  section_2_Top_Right: {
    flex: 0.3,
    borderRadius: 10,
    backgroundColor: "#54a0ff",
    alignItems: "center",
    justifyContent: "center",
  },
  section_3: {
    flex: 1.5,
    justifyContent: "flex-start",
    alignItems: "center",
    flexDirection: "row",
    paddingLeft: 10,
  },

  title: {
    justifyContent: "center",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default Task;
