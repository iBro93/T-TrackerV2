import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, Alert } from "react-native";
import { AntDesign } from "@expo/vector-icons";
import SubTaskList from "../../components/SubTaskList";
import { useNavigation } from "@react-navigation/native";
import {
  MaterialCommunityIcons,
  Feather,
  FontAwesome,
} from "@expo/vector-icons";
import { TouchableOpacity } from "react-native-gesture-handler";

const TaskScreen = () => {
  const navigation = useNavigation();
  const goBBack = navigation.goBack;

  const [isArrowDown, setArrowDirection] = useState(true);
  const [isSelected, setSelection] = useState(false);
  const toggleListVisibility = () => {
    setArrowDirection(!isArrowDown);
  };

  const onDueDatePress = () => {
    Alert.alert("Due Date screen is not implemented yet.");
  };
  const onReminderPress = () => {
    Alert.alert("Reminder screen is not implemented yet.");
  };
  const onRepeatPress = () => {
    Alert.alert("Repeat screen is not implemented yet.");
  };

  return (
    <View style={styles.root}>
      <View style={styles.Top_Section}>
        <TouchableOpacity onPress={toggleListVisibility}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              alignSelf: "flex-start",
              backgroundColor: "#54a0ff",
              width: "60%",
              height: 23,
              borderRadius: 10,
              marginLeft: 5,
            }}
          >
            <Text style={{ fontWeight: "bold" }}>TEST</Text>
            <AntDesign
              name={isArrowDown ? "caretdown" : "caretup"}
              size={16}
              color="black"
              style={{ paddingLeft: 5 }}
            />
          </View>
        </TouchableOpacity>
      </View>
      <View style={styles.Middele_Section}>
        <View style={{ marginLeft: 5, flexDirection: "row" }}>
          <Text style={{ paddingTop: 5, fontWeight: "bold", fontSize: 21 }}>
            Task task!
          </Text>
        </View>

        <View
          style={{
            flexDirection: "row",
            flex: 1,
          }}
        >
          <SubTaskList />
        </View>
      </View>
      <View style={styles.Bottom_Section}>
        <TouchableOpacity onPress={onDueDatePress}>
          <View
            style={{
              height: 40,
              flexDirection: "row",
              alignItems: "center",
              gap: 10,
              paddingLeft: 5,
            }}
          >
            <MaterialCommunityIcons
              name="arrow-split-horizontal"
              size={24}
              color="black"
            />
            <Text style={{ fontSize: 16 }}>Priority</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={onDueDatePress}>
          <View
            style={{
              height: 40,
              flexDirection: "row",
              alignItems: "center",
              gap: 10,
              paddingLeft: 5,
            }}
          >
            <FontAwesome name="calendar" size={22} color="black" />
            <Text style={{ fontSize: 16 }}>Due Date</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={onReminderPress}>
          <View
            style={{
              height: 40,
              flexDirection: "row",
              alignItems: "center",
              gap: 10,
              paddingLeft: 5,
            }}
          >
            <MaterialCommunityIcons
              name="bell-outline"
              size={22}
              color="black"
            />
            <Text style={{ fontSize: 16 }}>Reminder</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={onRepeatPress}>
          <View
            style={{
              height: 40,
              flexDirection: "row",
              alignItems: "center",
              gap: 10,
              paddingLeft: 5,
            }}
          >
            <Feather name="repeat" size={22} color="black" />
            <Text style={{ fontSize: 16 }}>Repeat</Text>
          </View>
        </TouchableOpacity>

        <View
          style={{
            height: 30,
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
            paddingLeft: 5,
          }}
        >
          <MaterialCommunityIcons
            name="note-text-outline"
            size={22}
            color="black"
          />
          <Text style={{ fontSize: 16 }}>Note</Text>
        </View>
        <View
          style={{
            flexDirection: "column",
            paddingLeft: 10,
          }}
        ></View>
        <TextInput>Text input</TextInput>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    flexDirection: "column",
    backgroundColor: "#FFFDF8",
  },
  Top_Section: {
    backgroundColor: "#FFFDF8",
    paddingTop: 5,
    width: "auto",
    flex: 0.04,
    flexDirection: "row",
  },

  Middele_Section: {
    flex: 0.55,
    width: "auto",
    backgroundColor: "#FFFDF8",
    marginBottom: 5,
    paddingTop: 10,
  },
  Bottom_Section: {
    flex: 0.378,
    width: "auto",
    backgroundColor: "#FFFDF8",
    flexDirection: "column",
    paddingTop: 0,
  },
});
export default TaskScreen;
