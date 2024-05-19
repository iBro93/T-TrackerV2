import React, { useState } from "react";
import {
  Pressable,
  Text,
  Modal,
  View,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
} from "react-native";
import TaskList from "../../components/TaskList";
import InputField from "../../components/InputField";
import BlueButton from "../../components/BlueButton";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { TextInput, TouchableOpacity } from "react-native-gesture-handler";
import { AntDesign } from "@expo/vector-icons";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import PriorityScreen from "../PriorityScreen/PriorityScreen";
import NewTask from "../NewTask/NewTask";

const HomeScreen = () => {
  //fake data for testing
  const tasks = [
    {
      id: "1",
      title: "Complete project proposal",
      description: "Write a detailed proposal for the new project",
      subtask: [
        "Research market trends",
        "Define project scope",
        "Create project timeline",
        "Gather necessary resources",
        "Prepare budget",
      ],
      category: "Work",
      priority: "High",
      dueDate: "2024-05-19T14:00:00",
      reminder: "2024-05-17T18:00:00",
      repeat: "Weekly",
      isDone: false,
    },
    {
      id: "2",
      title: "Buy groceries",
      description: "Purchase items for the week",
      subtask: ["Milk", "Eggs", "Bread", "Vegetables", "Fruits"],
      category: "Shopping",
      priority: "Low",
      dueDate: "2024-05-16T16:37:21.804Z",
      reminder: "2024-05-15T10:37:21.804Z",
      repeat: "Weekly",
      isDone: false,
    },
    {
      id: "3",
      title: "Clean the house",
      description: "Tidy up all rooms and do the laundry",
      subtask: ["Dust furniture", "Vacuum floors", "Wash dishes", "Do laundry"],
      category: "Home",
      priority: "Medium",
      dueDate: "2024-05-17T10:37:21.804Z",
      reminder: "2024-05-16T10:37:21.804Z",
      repeat: "Weekly",
      isDone: false,
    },
    {
      id: "4",
      title: "Exercise",
      description: "Go for a run or do a workout",
      subtask: [
        "Warm up",
        "Cardio exercises",
        "Strength training",
        "Cool down",
      ],
      category: "Personal",
      priority: "Medium",
      dueDate: "2024-05-18T18:00:00.804Z",
      reminder: "2024-05-18T17:30:00.804Z",
      repeat: "Daily",
      isDone: false,
    },
    {
      id: "5",
      title: "Read a book",
      description: "Spend some time reading a book",
      subtask: ["Choose a book", "Find a comfortable spot", "Enjoy reading"],
      category: "Study",
      priority: "Low",
      dueDate: "2024-05-19T20:00:00.804Z",
      reminder: "2024-05-18T19:30:00.804Z",
      repeat: "Weekly",
      isDone: false,
    },
    {
      id: "6",
      title: "Finish coding assignment",
      description:
        "Complete the coding assignment for the software development course",
      subtask: ["Implement feature A", "Test feature B", "Refactor code"],
      category: "Study",
      priority: "High",
      dueDate: "2024-05-20T23:59:00.804Z",
      reminder: "2024-05-19T18:00:00.804Z",
      repeat: "None",
      isDone: false,
    },
    {
      id: "7",
      title: "Plan vacation",
      description: "Research and plan a vacation trip",
      subtask: [
        "Choose destination",
        "Book flights",
        "Reserve accommodation",
        "Plan activities",
      ],
      category: "Other",
      priority: "Medium",
      dueDate: "2024-05-21T12:00:00.804Z",
      reminder: "2024-05-20T18:00:00.804Z",
      repeat: "None",
      isDone: false,
    },
    {
      id: "8",
      title: "Attend team meeting",
      description: "Join the weekly team meeting to discuss project progress",
      subtask: [
        "Prepare meeting agenda",
        "Review project updates",
        "Provide status report",
      ],
      category: "Work",
      priority: "Medium",
      dueDate: "2024-05-22T15:00:00.804Z",
      reminder: "2024-05-22T14:30:00.804Z",
      repeat: "Weekly",
      isDone: false,
    },
    {
      id: "9",
      title: "Call parents",
      description: "Give parents a call to catch up and chat",
      subtask: [],
      category: "Personal",
      priority: "Low",
      dueDate: "2024-05-23T19:00:00.804Z",
      reminder: "2024-05-23T18:30:00.804Z",
      repeat: "Monthly",
      isDone: false,
    },
    {
      id: "10",
      title: "Update resume",
      description: "Revise and update the resume for job applications",
      subtask: [
        "Add recent work experience",
        "Highlight key skills",
        "Proofread for errors",
      ],
      category: "Work",
      priority: "High",
      dueDate: "2024-05-24T17:00:00.804Z",
      reminder: "2024-05-24T16:30:00.804Z",
      repeat: "None",
      isDone: false,
    },
  ];

  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskDescription, setNewTaskDescription] = useState("");

  //function to add new task
  const addNewTask = () => {
    const newTask = {
      id: tasks.length + 1,
      title: newTaskTitle,
      description: newTaskDescription,
      subtask: [],
      category: "",
      priority: "",
      dueDate: "",
      dueTime: "",
      reminders: "",
      isDone: false,
    };

    setNewTaskTitle("");
    setNewTaskDescription("");

    setTasks([...tasks, newTask]);
  };

  const [newTaks, setNewTask] = useState("");

  const onPressNewTaskTEST = () => {
    setNewTask("New Task");
  };

  const [isArrowDown, setArrowDirection] = useState(true);
  const [isPriorArrowDown, setPriorArrowDirection] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const navigation = useNavigation();

  const [isPriorListVisible, setPriorListVisible] = useState(true);
  const [isListVisible, setListVisible] = useState(true);

  const toggleListVisibility = () => {
    setListVisible(!isListVisible);
    setArrowDirection(!isArrowDown);
  };
  const togglePriorListVisibility = () => {
    setPriorListVisible(!isPriorListVisible);
    setPriorArrowDirection(!isPriorArrowDown);
  };

  const onPressNewTask = () => {
    setModalVisible(true);
  };

  // Sort tasks by date
  // Sort tasks by date and time
  const sortedTasks = tasks.sort((a, b) => {
    const dateA = new Date(a.dueDate);
    const dateB = new Date(b.dueDate);
    return dateA - dateB;
  });

  // Get today's date

  const today = new Date();

  // Filter tasks into three main lists: previous, today, future
  const previousTasks = sortedTasks.filter((task) => {
    const taskDate = new Date(task.dueDate);
    return taskDate < today;
  });

  const todayTasks = sortedTasks.filter((task) => {
    const taskDate = new Date(task.dueDate);
    return taskDate.toDateString() === today.toDateString();
  });

  const futureTasks = sortedTasks.filter((task) => {
    const taskDate = new Date(task.dueDate);
    return taskDate > today;
  });

  const NewTaskScreen = () => {
    navigation.navigate("NewTask");
  };

  return (
    <SafeAreaView style={styles.root}>
      <ScrollView style={styles.Middele_Section}>
        <TaskList Title={"Previous"} data={previousTasks} />
        <TaskList Title={"Today"} data={todayTasks} />
        <TaskList Title={"Future"} data={futureTasks} />
      </ScrollView>

      <View
        style={{
          alignContent: "center",
          alignItems: "center",
        }}
      >
        <TouchableOpacity
          style={{ width: "100%", alignItems: "center" }}
          onPress={NewTaskScreen}
        >
          <BlueButton
            Width={"30%"}
            iconName={"plus"}
            Position={"absolute"}
            Height={"50"}
            Bottom={10}
          />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: {
    paddingTop: 10,
    flex: 1,
    paddingHorizontal: 10,
    flexDirection: "column",
    backgroundColor: "#FFFDF8",
  },
  Middele_Section: {
    flex: 1,
    width: "100%",
    marginBottom: 5,
  },

  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 22,
  },
  modalView: {
    width: "90%",
    height: "70%",
    //alignItems: "flex-start",
    justifyContent: "flex-start",
    backgroundColor: "#FFFDF8",
    borderRadius: 20,
    padding: 5,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  button: {
    borderRadius: 20,
    padding: 10,
    elevation: 2,
  },
  buttonOpen: {
    backgroundColor: "#F194FF",
  },
  buttonClose: {
    backgroundColor: "#2196F3",
  },
  textStyle: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
  modalText: {
    fontWeight: "600",
    fontSize: 20,
    margin: 15,
    textAlign: "center",
  },
});

export default HomeScreen;
