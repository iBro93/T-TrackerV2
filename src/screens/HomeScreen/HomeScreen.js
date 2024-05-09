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
const HomeScreen = () => {
  const [isArrowDown, setArrowDirection] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);

  const toggleListVisibility = () => {
    setArrowDirection(!isArrowDown);
  };

  const navigation = useNavigation();
  const onPressNewTask = () => {
    setModalVisible(true);
  };
  return (
    <SafeAreaView style={styles.root}>
      <ScrollView style={styles.Middele_Section}>
        <TaskList Title={"Previos"} />
      </ScrollView>

      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text style={styles.modalText}>New Task</Text>
            <TextInput
              style={{
                backgroundColor: "#e0e0e0",
                width: "100%",
                height: 60,
                padding: 5,
                borderRadius: 10,
                borderColor: "black",
                borderWidth: 1,
                marginBottom: 5,
              }}
              fontSize={16}
              inputMode="text"
              placeholder="Title"
            ></TextInput>
            <TextInput
              style={{
                backgroundColor: "#e0e0e0",
                width: "100%",
                height: 150,
                padding: 5,
                borderRadius: 10,
                borderColor: "black",
                borderWidth: 1,
                paddingBottom: 115,
              }}
              fontSize={16}
              inputMode="text"
              numberOfLines={5}
              placeholder="Description"
              multiline={true}
            ></TextInput>
            <View>
              <TouchableOpacity
                style={styles.Categories}
                onPress={toggleListVisibility}
              >
                <MaterialCommunityIcons
                  name="shape-plus"
                  size={24}
                  color="black"
                />

                <Text style={{ paddingLeft: 10, fontSize: 18, marginRight: 5 }}>
                  Categories
                </Text>
                <AntDesign
                  name={isArrowDown ? "caretdown" : "caretup"}
                  size={16}
                  color="black"
                />
              </TouchableOpacity>
            </View>
            <View>
              <TouchableOpacity
                style={styles.Priority}
                onPress={toggleListVisibility}
              >
                <MaterialCommunityIcons
                  name="arrow-split-horizontal"
                  size={24}
                  color="black"
                />

                <Text style={{ paddingLeft: 10, fontSize: 18, marginRight: 5 }}>
                  Priority
                </Text>
                <AntDesign
                  name={isArrowDown ? "caretdown" : "caretup"}
                  size={16}
                  color="black"
                />
              </TouchableOpacity>
            </View>
            <Pressable onPress={() => setModalVisible(!modalVisible)}>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-evenly",
                  alignSelf: "stretch",
                }}
              >
                <Text
                  style={{
                    fontSize: 20,
                    margin: 15,
                    textAlign: "left",
                    color: "#6980d2",
                  }}
                >
                  Save
                </Text>
                <Text
                  style={{
                    fontSize: 20,
                    margin: 15,
                    textAlign: "right",
                    color: "#c61010",
                  }}
                >
                  Cancel
                </Text>
              </View>
            </Pressable>
          </View>
        </View>
      </Modal>
      <View
        style={{
          alignContent: "center",
          alignItems: "center",
        }}
      >
        <TouchableOpacity
          style={{ width: "100%", alignItems: "center" }}
          onPress={onPressNewTask}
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
    fontSize: 20,
    margin: 15,
    textAlign: "center",
  },
  Categories: {
    height: 50,
    justifyContent: "flex-start",
    alignItems: "center",
    flexDirection: "row",
    paddingLeft: 10,
    // backgroundColor: "cyan",
  },
  Priority: {
    height: 50,
    justifyContent: "flex-start",
    flexDirection: "row",
    paddingLeft: 10,
    //backgroundColor: "green",
    alignItems: "center",
  },
});

export default HomeScreen;
