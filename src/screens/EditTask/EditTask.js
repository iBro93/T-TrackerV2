import React, { useState, useRef } from "react";
import {
  Alert,
  Modal,
  StyleSheet,
  Text,
  Pressable,
  View,
  TextInput,
} from "react-native";
import {
  AntDesign,
  MaterialCommunityIcons,
  FontAwesome6,
  MaterialIcons,
  FontAwesome,
  Feather,
} from "@expo/vector-icons";
import { ScrollView, TouchableOpacity } from "react-native-gesture-handler";
import { useNavigation } from "@react-navigation/native";
import SubTask from "../../components/SubTask/SubTask";
import DateTimePicker from "@react-native-community/datetimepicker";
import { db, collection, addDoc, auth } from "../../firebase/firebaseConfig";
import { get } from "firebase/database";
import { firebase } from "@react-native-firebase/auth";
import { UserContextLogIn } from "../../user";

const EditTaks = () => {
  const navigation = useNavigation();

  const textInputRef = useRef(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("");
  const [category, setCategory] = useState("No Category");
  const [dueDate, setDueDate] = useState(new Date());

  const [reminder, setReminder] = useState(new Date());
  const [repeat, setRepeat] = useState("No Repeat");
  const [subtask, setSubtask] = useState([]);
  const [subtaskList, setSubtaskList] = useState([]);

  console.log(typeof title + " " + typeof description);
  console.log(typeof priority + " " + typeof category);
  console.log(typeof dueDate);
  console.log(typeof reminder);
  console.log(typeof repeat);
  console.log(typeof subtask + " " + typeof subtaskList);

  const [mode, setMode] = useState("date");
  const [show, setShow] = useState(false);
  const [modeRe, setModeRe] = useState("date");
  const [showRe, setShowRe] = useState(false);

  const onChange = (selectedDate) => {
    const currentDate = selectedDate;
    setShow(false);
    setDueDate(currentDate);
  };

  const showMode = (currentMode) => {
    setShow(true);
    setMode(currentMode);
  };

  const showDatepicker = () => {
    showMode("date");
  };

  const showTimepicker = () => {
    showMode("time");
  };
  const onChangeReminder = (event, selectedDate) => {
    const currentDate = selectedDate;
    setShowRe(false);
    setReminder(currentDate);
  };

  const showModeRe = (currentMode) => {
    setShowRe(true);
    setModeRe(currentMode);
  };

  const showDatepickerRe = () => {
    showModeRe("date");
  };

  const showTimepickerRe = () => {
    showModeRe("time");
  };

  //End
  const [PriorityModalVisible, setPriorityModalVisible] = useState(false);
  const [CategoryModalVisible, setCategoryModalVisible] = useState(false);
  const [RepeatModalVisible, setRepeatModalVisible] = useState(false);

  onPressNewSubTaskPluss = () => {
    if (subtask !== "") {
      setSubtaskList([subtask, ...subtaskList]);
    }
    setSubtask("");
  };
  const onDeleteSubTask = (index) => {
    Alert.alert(
      "Confirm Deletion",
      "Are you sure you want to delete this subtask?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          onPress: () => {
            const updatedSubtaskList = [...subtaskList];
            updatedSubtaskList.splice(index, 1);
            setSubtaskList(updatedSubtaskList);
          },
        },
      ]
    );
  };

  const onPriorityPress = () => {
    setPriorityModalVisible(true);
  };
  const onSelectPriority = (value) => {
    setPriority(value);
    setPriorityModalVisible(false);
  };

  const onCategoryPress = () => {
    setCategoryModalVisible(true);
  };
  const onCategorySelect = (value) => {
    setCategory(value);
    setCategoryModalVisible(false);
  };

  const onRepeatPress = () => {
    setRepeatModalVisible(true);
  };
  const onRepeatSelect = (value) => {
    setRepeat(value);
    setRepeatModalVisible(false);
  };

  const onCancelPress = () => {
    textInputRef.current.clear();
    navigation.goBack();
    setTitle("");
    setDescription("");
    setPriority("");
    setCategory("No Category");
    setDueDate(new Date());
    setReminder(new Date());
    setRepeat("No Repeat");
    setSubtask([]);
    setSubtaskList([]);
  };

  const onSavePress = async () => {
    const user = auth().currentUser;
    if (!user) {
      setError("User is not authenticated");
      return;
    }
    try {
      const docRef = await firestore().collection("tasks").add({
        title: title,
        description: description,
        priority: priority,
        category: category,
        dueDate: dueDate,
        reminder: reminder,
        repeat: repeat,
        subtaskList: subtaskList,
        isDone: false,
      });
      console.log("Document written with ID: ", docRef.id);
    } catch (e) {
      console.log("Error adding document: ", e);
    }
    navigation.goBack();
    setTitle("");
    setDescription("");
    setPriority("");
    setCategory("No Category");
    setDueDate(new Date());
    setReminder(new Date());
    setRepeat("No Repeat");
    setSubtask([]);
    setSubtaskList([]);
  };

  let iconName = {
    name: "minus",
    color: "#000000",
    library: FontAwesome6,
  };

  if (priority === "High") {
    iconName = {
      name: "keyboard-double-arrow-up",
      color: "#c61010",
      library: MaterialIcons,
    };
  } else if (priority === "Medium") {
    iconName = {
      name: "equals",
      color: "#D0B85D",
      library: FontAwesome6,
    };
  } else if (priority === "Low") {
    iconName = {
      name: "keyboard-double-arrow-down",
      color: "#62b13d",
      library: MaterialIcons,
    };
  }

  return (
    <View style={styles.root}>
      <View style={styles.Top_Section}>
        <TextInput
          ref={textInputRef}
          style={{
            height: 40,
            width: "97%",
            alignSelf: "center",
            backgroundColor: "#e0e0e0",
            borderColor: "black",
            borderWidth: 1,
            borderRadius: 10,
            height: 60,
            padding: 10,
          }}
          value={title}
          onChangeText={(text) => setTitle(text)}
          placeholder="Title"
        ></TextInput>
        <TextInput
          ref={textInputRef}
          style={{
            height: 160,
            width: "97%",
            alignSelf: "center",
            backgroundColor: "#e0e0e0",
            borderColor: "black",
            borderWidth: 1,
            borderRadius: 10,
            height: 160,
            padding: 5,
          }}
          value={description}
          onChangeText={(text) => setDescription(text)}
          placeholder="Description"
          multiline={true}
          textAlignVertical="top"
          padding={10}
        ></TextInput>
      </View>
      <View style={styles.AddSubTaskSection}>
        <TextInput
          ref={textInputRef}
          style={{
            backgroundColor: "#e0e0e0",
            width: "88%",
            height: 40,
            padding: 5,
            borderRadius: 10,
            borderColor: "black",
            borderWidth: 1,
          }}
          padding={10}
          value={subtask}
          onChangeText={(text) => setSubtask(text)}
          placeholder="Add SubTask"
        />
        <TouchableOpacity onPress={onPressNewSubTaskPluss}>
          <AntDesign name="plus" size={22} color="black" />
        </TouchableOpacity>
      </View>
      <View style={styles.subTaskSection}>
        <ScrollView>
          {subtaskList.length === 0 ? (
            <Text>No subtasks</Text>
          ) : (
            subtaskList.map((item, index) => (
              <Pressable key={index} onLongPress={() => onDeleteSubTask(index)}>
                <View>
                  <SubTask SubTaskText={item} />
                </View>
              </Pressable>
            ))
          )}
        </ScrollView>
      </View>
      <View style={styles.Middele_Section}>
        <TouchableOpacity onPress={onPriorityPress}>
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
            <Text style={{ fontSize: 16, fontWeight: "bold" }}>{priority}</Text>
            {iconName && (
              <iconName.library
                name={iconName.name}
                size={22}
                color={iconName.color}
                paddingLeft={5}
              />
            )}
          </View>
        </TouchableOpacity>
        <Modal
          animationType="slide"
          transparent={true}
          visible={PriorityModalVisible}
          onRequestClose={() => {
            setPriorityModalVisible(!PriorityModalVisible);
          }}
        >
          <View style={styles.centeredView}>
            <View style={styles.modalView}>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-evenly",
                  marginBottom: 10,
                }}
              >
                <View
                  style={{
                    width: "80%",
                    alignItems: "center",

                    paddingLeft: 10,
                  }}
                >
                  <Text style={{ fontSize: 20, fontWeight: "600" }}>
                    Priority
                  </Text>
                </View>
                <View>
                  <Pressable
                    onPress={() =>
                      setPriorityModalVisible(!PriorityModalVisible)
                    }
                  >
                    <AntDesign name="close" size={22} color="black" />
                  </Pressable>
                </View>
              </View>
              <View
                style={{
                  flexDirection: "column",
                  height: "80%",
                  justifyContent: "space-evenly",
                  marginBottom: 10,
                }}
              >
                <Pressable
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                  onPress={() => onSelectPriority("High")}
                >
                  <MaterialIcons
                    name="keyboard-double-arrow-up"
                    size={24}
                    color="#c61010"
                  />
                  <Text> High</Text>
                </Pressable>
                <Pressable
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                  onPress={() => onSelectPriority("Medium")}
                >
                  <FontAwesome6 name="equals" size={22} color="#D0B85D" />
                  <Text> Medium</Text>
                </Pressable>
                <Pressable
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                  onPress={() => onSelectPriority("Low")}
                >
                  <MaterialIcons
                    name="keyboard-double-arrow-down"
                    size={24}
                    color="#62b13d"
                  />
                  <Text>Low</Text>
                </Pressable>
                <Pressable
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                  onPress={() => onSelectPriority("No Priority")}
                >
                  <FontAwesome6 name="minus" size={24} color="#000000" />
                  <Text>No Priority</Text>
                </Pressable>
              </View>
            </View>
          </View>
        </Modal>

        <TouchableOpacity onPress={onCategoryPress}>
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
            <Text style={{ fontSize: 16, fontWeight: "bold" }}>{category}</Text>
          </View>
        </TouchableOpacity>
        <Modal
          animationType="slide"
          transparent={true}
          visible={CategoryModalVisible}
          onRequestClose={() => {
            setCategoryModalVisible(!CategoryModalVisible);
          }}
        >
          <View style={styles.centeredView}>
            <View style={styles.modalView}>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-evenly",
                  marginBottom: 10,
                }}
              >
                <View
                  style={{
                    width: "80%",
                    alignItems: "center",

                    paddingLeft: 10,
                  }}
                >
                  <Text style={{ fontSize: 20, fontWeight: "600" }}>
                    Category
                  </Text>
                </View>
                <View>
                  <Pressable
                    onPress={() =>
                      setCategoryModalVisible(!CategoryModalVisible)
                    }
                  >
                    <AntDesign name="close" size={22} color="black" />
                  </Pressable>
                </View>
              </View>
              <View
                style={{
                  flexDirection: "column",
                  height: "80%",
                  justifyContent: "space-evenly",
                  marginBottom: 10,
                }}
              >
                <Pressable
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                  onPress={() => onCategorySelect("Personal")}
                >
                  <MaterialCommunityIcons
                    name="account"
                    size={24}
                    color="black"
                  />
                  <Text> Personal</Text>
                </Pressable>
                <Pressable
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                  onPress={() => onCategorySelect("Work")}
                >
                  <MaterialCommunityIcons
                    name="briefcase"
                    size={24}
                    color="black"
                  />
                  <Text> Work</Text>
                </Pressable>
                <Pressable
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                  onPress={() => onCategorySelect("Study")}
                >
                  <MaterialCommunityIcons
                    name="book-open-variant"
                    size={24}
                    color="black"
                  />
                  <Text> Study</Text>
                </Pressable>
                <Pressable
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                  onPress={() => onCategorySelect("Shopping")}
                >
                  <MaterialCommunityIcons name="cart" size={24} color="black" />
                  <Text> Shopping</Text>
                </Pressable>
                <Pressable
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                  onPress={() => onCategorySelect("Others")}
                >
                  <MaterialCommunityIcons
                    name="dots-horizontal"
                    size={24}
                    color="black"
                  />
                  <Text> Others</Text>
                </Pressable>
              </View>
            </View>
          </View>
        </Modal>

        <View
          style={{
            height: 40,
            width: "97%",
            flexDirection: "row",
            alignSelf: "center",
          }}
        >
          <TouchableOpacity onPress={showDatepicker}>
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
                {dueDate.toLocaleDateString()}
              </Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity onPress={showTimepicker}>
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
                {dueDate.toTimeString().substring(0, 5)}
              </Text>
            </View>
          </TouchableOpacity>
        </View>
        {show && (
          <DateTimePicker
            testID="dateTimePicker"
            value={dueDate}
            mode={mode}
            is24Hour={true}
            onChange={onChange}
          />
        )}

        <View
          style={{
            height: 40,
            width: "97%",
            flexDirection: "row",
            alignSelf: "center",
          }}
        >
          <TouchableOpacity onPress={showDatepickerRe}>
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
                {reminder.toLocaleDateString()}
              </Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity onPress={showTimepickerRe}>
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
                {reminder.toTimeString().substring(0, 5)}
              </Text>
            </View>
          </TouchableOpacity>
          {showRe && (
            <DateTimePicker
              value={reminder}
              mode={modeRe}
              is24Hour={true}
              onChange={onChangeReminder}
            />
          )}
        </View>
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
            <Text style={{ fontSize: 16 }}>Repeat:</Text>
            <Text style={{ fontSize: 16, fontWeight: "bold" }}>{repeat}</Text>
          </View>
        </TouchableOpacity>
        <Modal
          animationType="slide"
          transparent={true}
          visible={RepeatModalVisible}
          onRequestClose={() => {
            setRepeatModalVisible(!RepeatModalVisible);
          }}
        >
          <View style={styles.centeredView}>
            <View style={styles.modalView}>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-evenly",
                  marginBottom: 10,
                }}
              >
                <View
                  style={{
                    width: "80%",
                    alignItems: "center",
                    paddingLeft: 10,
                  }}
                >
                  <Text style={{ fontSize: 20, fontWeight: "600" }}>
                    Repeat
                  </Text>
                </View>
                <View>
                  <Pressable
                    onPress={() => setRepeatModalVisible(!RepeatModalVisible)}
                  >
                    <AntDesign name="close" size={22} color="black" />
                  </Pressable>
                </View>
              </View>
              <View
                style={{
                  paddingLeft: 5,
                  flexDirection: "column",
                  height: "80%",
                  justifyContent: "space-evenly",
                  marginBottom: 10,
                }}
              >
                <Pressable
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                  onPress={() => onRepeatSelect("Daily")}
                >
                  <Feather name="repeat" size={24} color="black" />
                  <Text style={{ paddingLeft: 5 }}>Daily</Text>
                </Pressable>
                <Pressable
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                  onPress={() => onRepeatSelect("Weekly")}
                >
                  <Feather name="repeat" size={24} color="black" />
                  <Text style={{ paddingLeft: 5 }}> Weekly</Text>
                </Pressable>
                <Pressable
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                  onPress={() => onRepeatSelect("Monthly")}
                >
                  <Feather name="repeat" size={24} color="black" />
                  <Text style={{ paddingLeft: 5 }}> Monthly</Text>
                </Pressable>
                <Pressable
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                  onPress={() => onRepeatSelect("Yearly")}
                >
                  <Feather name="repeat" size={24} color="black" />
                  <Text style={{ paddingLeft: 5 }}> Yearly</Text>
                </Pressable>
                <Pressable
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                  onPress={() => onRepeatSelect("No Repeat")}
                >
                  <Feather name="repeat" size={24} color="black" />
                  <Text style={{ paddingLeft: 5 }}> No Repeat</Text>
                </Pressable>
              </View>
            </View>
          </View>
        </Modal>

        <View style={styles.Botton_Section}>
          <TouchableOpacity onPress={onSavePress}>
            <Text
              style={{
                fontSize: 20,
                textAlign: "left",
                color: "#6980d2",
              }}
            >
              Save
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onCancelPress}>
            <Text
              style={{
                fontSize: 20,
                textAlign: "right",
                color: "#c61010",
              }}
            >
              Cancel
            </Text>
          </TouchableOpacity>
        </View>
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
    flex: 1.1,
    flexDirection: "column",
    justifyContent: "space-evenly",
    alignSelf: "center",
    width: "100%",
  },
  AddSubTaskSection: {
    flex: 0.24,
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
  },
  subTaskSection: {
    flex: 1,
    height: "30%",
    alignItems: "stretch",
    padding: 5,
  },

  Middele_Section: {
    flex: 1,
    height: "30%",
    width: "auto",
    flexDirection: "column",
  },
  Botton_Section: {
    flex: 1,
    height: "20%",
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    width: "auto",
    paddingBottom: 10,
  },
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  modalView: {
    width: "40%",
    height: "30%",
    justifyContent: "flex-start",
    backgroundColor: "#e0e0e0",
    borderRadius: 20,
    padding: 5,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
  },
  modalText: {
    marginBottom: 15,
    textAlign: "center",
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
    marginBottom: 15,
    textAlign: "center",
  },
});

export default EditTaks;
