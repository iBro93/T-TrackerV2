import React, { useState } from "react";
import {
  Text,
  View,
  StyleSheet,
  TouchableHighlight,
  TouchableOpacity,
} from "react-native";
import CheckBox from "../CheckBox/CheckBox";
import { useNavigation } from "@react-navigation/native";
import {
  MaterialIcons,
  Feather,
  FontAwesome6,
  MaterialCommunityIcons,
} from "@expo/vector-icons";

const Task = ({ TaskText, Time, Date, Priority, Catagory }) => {
  const [isSelected, setSelection] = useState(false);
  const navigation = useNavigation();
  const onPressTask = () => {
    navigation.navigate("TaskScreen");
  };
  if (Priority === "High") {
    var iconName = {
      name: "keyboard-double-arrow-up",
      color: "#c61010",
      librarry: MaterialIcons,
    };
  } else if (Priority === "Medium") {
    var iconName = {
      name: "equals",
      color: "#fa1515",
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
    <TouchableOpacity onPress={onPressTask}>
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
              <Text>{Time + " " + Date}</Text>
            </View>
            <View style={styles.Icone_Section}>
              <MaterialIcons name="alarm" size={18} color="black" />
              <MaterialCommunityIcons
                name="note-text-outline"
                size={18}
                color="black"
              />
              <Feather name="repeat" size={18} color="black" />
            </View>
          </View>
        </View>
        <View style={styles.section_3}>
          <Text>Priority:</Text>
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
    </TouchableOpacity>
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
    flex: 0.7,
    justifyContent: "center",
    alignItems: "flex-start",
    paddingLeft: 5,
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
