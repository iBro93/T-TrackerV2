import React, { useState, useEffect } from "react";
import {
  Text,
  View,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import Task from "../Task";
import { AntDesign } from "@expo/vector-icons";
import { TouchableOpacity } from "react-native-gesture-handler";
import {
  db,
  collection,
  getDocs,
  deleteDoc,
  doc,
} from "../../firebase/firebaseConfig";
import { UserContextLogIn } from "../../user";
import { useContext } from "react";

// TaskList component is a list of tasks with a title.
const TaskList = ({ Title, data }) => {
  const { user } = useContext(UserContextLogIn);
  const navigation = useNavigation();

  // Tiltle is the title of the list and data is the array of tasks.

  // variables to control the visibility of the list and the arrow direction
  const [isArrowDown, setArrowDirection] = useState(true);
  const [isListVisible, setListVisible] = useState(true);

  // variable to store the tasks
  // ...existing code...

  const [tasks, setTasks] = useState([]);

  // function to toggle the visibility of the list and the arrow direction
  const toggleListVisibility = () => {
    setListVisible(!isListVisible);
    setArrowDirection(!isArrowDown);
  };
  const onPressTask = (data) => {
    navigation.navigate("TaskScreen", data);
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
          <ScrollView data={data} key={data.id}>
            {data.map((data) => (
              <TouchableOpacity
                key={data.id}
                onPress={() => onPressTask(data)}
                onLongPress={() => {
                  deleteDoc(doc(db, "users", user.uid, "tasks", data.id));
                  Alert.alert("Task has been deleted");
                }}
              >
                <Task
                  TaskText={data.title}
                  Catagory={data.category}
                  Date={data.dueDate}
                  Priority={data.priority}
                  Reminder={data.reminder}
                  Discription={data.description}
                  Repeat={data.repeat}
                />
              </TouchableOpacity>
            ))}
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
