import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, Alert } from "react-native";
import { AntDesign } from "@expo/vector-icons";
import SubTaskList from "../../components/SubTaskList";
import { useNavigation } from "@react-navigation/native";
import {
  MaterialCommunityIcons,
  MaterialIcons,
  Feather,
  FontAwesome,
  FontAwesome6,
} from "@expo/vector-icons";
import { TouchableOpacity } from "react-native-gesture-handler";
import { setPriority } from "firebase/database";

const TaskScreen = ({ route }) => {
  const data = route.params;
  const navigation = useNavigation();
  const goBBack = navigation.goBack;
  const [isSelected, setSelection] = useState(false);

  const DueDate = data.dueDate;
  const ReminderDate = data.reminder;

  console.log(data.dueDate);

  const DateAndTime = DueDate.split("T");
  const Datef = DateAndTime[0];
  const Timef = DateAndTime[1].split(":");

  const ReminderDandT = ReminderDate.split("T");
  const RDatef = ReminderDandT[0];
  const RTimef = ReminderDandT[1].split(":");

  let iconName = {
    name: "minus",
    color: "#000000",
    library: FontAwesome6,
  };

  if (data.priority === "High") {
    iconName = {
      name: "keyboard-double-arrow-up",
      color: "#c61010",
      library: MaterialIcons,
    };
  } else if (data.priority === "Medium") {
    iconName = {
      name: "equals",
      color: "#D0B85D",
      library: FontAwesome6,
    };
  } else if (data.priority === "Low") {
    iconName = {
      name: "keyboard-double-arrow-down",
      color: "#62b13d",
      library: MaterialIcons,
    };
  }

  const onDueDatePress = () => {
    Alert.alert("Due Date screen is not implemented yet.");
  };
  const onReminderPress = () => {
    Alert.alert("Reminder screen is not implemented yet.");
  };
  const onRepeatPress = () => {
    Alert.alert("Repeat screen is not implemented yet.");
  };
  const onPriorityPress = () => {
    Alert.alert("Priority screen is not implemented yet.");
  };
  const onCategoryPress = () => {
    Alert.alert("Category screen is not implemented yet.");
  };

  return (
    <View style={styles.root}>
      <View style={styles.Middele_Section}>
        <View style={{ marginLeft: 10, flexDirection: "row" }}>
          <Text style={{ paddingTop: 5, fontWeight: "bold", fontSize: 21 }}>
            {data.title}
          </Text>
        </View>

        <View
          style={{
            flexDirection: "row",
            flex: 1,
          }}
        >
          <SubTaskList subtaskText={data.subtask} />
        </View>
      </View>
      <View style={styles.Bottom_Section}>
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
          <Text style={{ fontSize: 16 }}>Priority: </Text>
          <Text style={{ fontSize: 16, fontWeight: "bold" }}>
            {data.priority}
          </Text>
          {iconName && (
            <iconName.library
              name={iconName.name}
              size={22}
              color={iconName.color}
              paddingLeft={5}
            />
          )}
        </View>

        <View
          style={{
            height: 40,
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
            paddingLeft: 5,
          }}
        >
          <MaterialCommunityIcons name="shape-plus" size={24} color="black" />
          <Text style={{ fontSize: 16 }}>Category:</Text>
          <Text style={{ fontSize: 16, fontWeight: "bold" }}>
            {"" + data.category}
          </Text>
        </View>

        <View
          style={{
            height: 40,
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
            paddingLeft: 5,
          }}
        >
          <View
            style={{
              height: "100%",
              flexDirection: "row",
              alignItems: "center",
              gap: 10,

              paddingEnd: 40,
            }}
          >
            <FontAwesome name="calendar" size={22} color="black" />
            <Text style={{ fontSize: 16 }}>Due Date: </Text>
            <Text style={{ fontSize: 16, fontWeight: "bold" }}>
              {"Date: " + Datef}
            </Text>
          </View>
          <View
            style={{
              height: "100%",
              flexDirection: "row",
              alignItems: "center",
              gap: 10,

              paddingEnd: 40,
            }}
          >
            <MaterialIcons name="access-time" size={22} color="black" />
            <Text style={{ fontSize: 16 }}>Time: </Text>
            <Text style={{ fontSize: 16, fontWeight: "bold" }}>
              {Timef[0] + ":" + Timef[1]}
            </Text>
          </View>
        </View>

        <View
          style={{
            height: 40,
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
            paddingLeft: 5,
          }}
        >
          <View
            style={{
              height: "100%",
              flexDirection: "row",
              alignItems: "center",
              gap: 10,

              paddingEnd: 40,
            }}
          >
            <MaterialCommunityIcons
              name="bell-outline"
              size={22}
              color="black"
            />
            <Text style={{ fontSize: 16 }}>Reminder:</Text>
            <Text style={{ fontSize: 16, fontWeight: "bold" }}>
              {"Date: " + RDatef}
            </Text>
          </View>
          <View
            style={{
              height: "100%",
              flexDirection: "row",
              alignItems: "center",
              gap: 10,

              paddingEnd: 40,
            }}
          >
            <MaterialIcons name="access-time" size={22} color="black" />
            <Text style={{ fontSize: 16 }}>Time: </Text>
            <Text style={{ fontSize: 16, fontWeight: "bold" }}>
              {RTimef[0] + ":" + RTimef[1]}
            </Text>
          </View>
        </View>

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
          <Text style={{ fontSize: 16 }}>Repeat:</Text>
          <Text style={{ fontSize: 16, fontWeight: "bold" }}>
            {data.repeat}
          </Text>
        </View>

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
          <Text style={{ fontSize: 16 }}>Description</Text>
        </View>
        <View
          style={{
            flexDirection: "column",
            paddingLeft: 10,
          }}
        ></View>
        <TextInput
          style={{
            backgroundColor: "#e0e0e0",
            width: "95%",
            borderColor: "black",
            borderWidth: 1,
            borderRadius: 10,
            height: 110,
            padding: 5,
            alignSelf: "center",
            margin: 7,
            marginEnd: 5,
          }}
          placeholder="Description"
          multiline={true}
          textAlignVertical="top"
          padding={10}
          readOnly={true}
          fontSize={16}
          color="black"
        >
          {data.description}
        </TextInput>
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
    flex: 0.49,
    width: "auto",
    backgroundColor: "#FFFDF8",
    flexDirection: "column",
    paddingTop: 0,
  },
});
export default TaskScreen;
