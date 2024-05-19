import React, { useState } from "react";
import {
  View,
  StyleSheet,
  Text,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TextInput,
  Button,
  Alert,
} from "react-native";
import InputField from "../../components/InputField";
import BlueButton from "../../components/BlueButton";
import { AntDesign } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase/firebaseConfig";

const CreateAccountScreen = () => {
  //variable for navigation
  const navigation = useNavigation();

  //variables for the user's first name, last name, age, email, and password
  const [userFname, setUserFname] = useState("");
  const [userLname, setUserLname] = useState("");
  const [userAge, setUserAge] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  //function to handle the create account
  const handleCreateAccount = async () => {
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        navigation.navigate("LogIn");
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        Alert.alert("Error" + errorCode, errorMessage);
      });
  };

  //function to handle the back button
  const onPressBack = () => {
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : null}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={styles.Top}>
          <AntDesign
            name="arrowleft"
            size={24}
            color="black"
            onPress={onPressBack}
          />
        </View>
        <View
          style={{
            flex: 0.25,
            alignContent: "center",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text style={{ fontSize: 23, fontWeight: "500" }}>
            Create Account
          </Text>
        </View>

        <View style={{ flexDirection: "row" }}>
          <TextInput
            placeholder="First Name"
            value={userFname}
            onChangeText={setUserFname}
            style={{
              margin: 10,
              backgroundColor: "#e0e0e0",
              width: "45%",
              height: 55,
              borderRadius: 10,
              borderColor: "black",
              borderWidth: 1,
              paddingLeft: 7,
              fontSize: 16,
            }}
          ></TextInput>
          <TextInput
            placeholder="Last Name"
            value={userLname}
            onChangeText={setUserLname}
            style={{
              margin: 10,
              backgroundColor: "#e0e0e0",
              width: "45%",
              height: 55,
              borderRadius: 10,
              borderColor: "black",
              borderWidth: 1,
              paddingLeft: 7,
              fontSize: 16,
            }}
          ></TextInput>
        </View>
        <View style={{ flex: 0.2 }}>
          <TextInput
            placeholder="Date of Birth"
            value={userAge}
            onChangeText={setUserAge}
            autoCapitalize="none"
            style={{
              margin: 10,
              backgroundColor: "#e0e0e0",
              width: "95%",
              height: 55,
              borderRadius: 10,
              borderColor: "black",
              borderWidth: 1,
              paddingLeft: 7,
              fontSize: 16,
            }}
          ></TextInput>
          <TextInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            style={{
              margin: 10,
              backgroundColor: "#e0e0e0",
              width: "95%",
              height: 55,
              borderRadius: 10,
              borderColor: "black",
              borderWidth: 1,
              paddingLeft: 7,
              fontSize: 16,
            }}
          ></TextInput>
          <TextInput
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={true}
            style={{
              margin: 10,
              backgroundColor: "#e0e0e0",
              width: "95%",
              height: 55,
              borderRadius: 10,
              borderColor: "black",
              borderWidth: 1,
              paddingLeft: 7,
              fontSize: 16,
            }}
          ></TextInput>
        </View>
        <View
          style={{
            flex: 0.1,
            alignContent: "center",
            alignItems: "center",
          }}
        >
          <Button
            title="Create Account"
            color="#54a0ff"
            onPress={handleCreateAccount}
          />
        </View>
        <View
          style={{
            flex: 0.1,
            alignContent: "center",
            alignItems: "center",
          }}
        >
          <Text style={{ margin: 10 }}>Or</Text>
          <Text style={{ margin: 10 }}>Continue with</Text>

          <View style={{ flexDirection: "row" }}>
            <Text style={{ color: "#4285F4", fontSize: 24 }}>G</Text>
            <Text style={{ color: "#34A853", fontSize: 24 }}>o</Text>
            <Text style={{ color: "#FBBC05", fontSize: 24 }}>o</Text>
            <Text style={{ color: "#4285F4", fontSize: 24 }}>g</Text>
            <Text style={{ color: "#34A853", fontSize: 24 }}>l</Text>
            <Text style={{ color: "#EA4335", fontSize: 24 }}>e</Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    backgroundColor: "#FFFDF8",
  },
  Top: {
    flex: 0.09,
    paddingLeft: 10,
    justifyContent: "center",
    alignContent: "flex-start",
    alignItems: "flex-start",
  },
});

export default CreateAccountScreen;
