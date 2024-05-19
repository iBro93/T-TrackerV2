import React, { useState, useEffect, useContext } from "react";
import { View, StyleSheet, Text, Alert, Pressable, Button } from "react-native";
import InputField from "../../components/InputField";
import BlueButton from "../../components/BlueButton";
import { useNavigation } from "@react-navigation/native";
import { TextInput, TouchableOpacity } from "react-native-gesture-handler";
import {
  GoogleAuthProvider,
  signInWithCredential,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
} from "firebase/auth";
import { auth } from "../../firebase/firebaseConfig";
import SideMenuNavi from "../../navigation/SideMenuNavi";
import { NavigationContainer } from "@react-navigation/native";
import { UserContextLogIn } from "../../user";

import * as Google from "expo-auth-session/providers/google";
import * as WebBrowser from "expo-web-browser";
import AsyncStorage from "@react-native-async-storage/async-storage";

WebBrowser.maybeCompleteAuthSession();
const LogInScreen = () => {
  const { setUser } = useContext(UserContextLogIn);
  const [userInfo, setUserInfo] = useState();
  const [request, response, promptAsync] = Google.useIdTokenAuthRequest({
    androidClientId:
      "131278776932-ieaujqu5una90es0n391b26pv6grc6l8.apps.googleusercontent.com",
  });

  const checkLocalUser = async () => {
    try {
      const user = await AsyncStorage.getItem("user");
      const userData = user ? JSON.parse(user) : null;
      setUser(userData);
      if (user) {
        setUser(JSON.parse(user));
      }
    } catch (error) {
      console.log("Error getting user from local storage", error);
    }
  };

  useEffect(() => {
    checkLocalUser();
    if (response?.type === "success") {
      const { id_token } = response.params;
      const credential = GoogleAuthProvider.credential(id_token);
      signInWithCredential(auth, credential)
        .then((userCredential) => {
          setUser(userCredential.user);
        })
        .catch((error) => {
          Alert.alert("Error", error.message);
        });
    }
  }, [response]);

  const navigation = useNavigation();
  //variables for the email and password
  const [user2, setUsername2] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);

  const handleLogin = () => {
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        setUser(userCredential.user);
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        Alert.alert("Error", errorMessage);
      });
  };

  const OnPressCreateAccount = () => {
    navigation.navigate("CreateAccount");
  };

  const OnPressForgetPassword = () => {
    Alert.alert("Please contact support");
  };

  return (
    <View style={styles.container}>
      <View
        style={{
          flex: 0.3,

          alignContent: "center",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text style={{ fontSize: 23, fontWeight: "500" }}>LogIn</Text>
      </View>

      <View>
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
          alignContent: "center",
          alignItems: "center",
        }}
      >
        <TouchableOpacity onPress={OnPressForgetPassword}>
          <Text style={{ margin: 10 }}>Forgot password?</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={OnPressCreateAccount}>
          <Text style={{ margin: 10 }}>Create an account</Text>
        </TouchableOpacity>
        <Button title="Login" color="#54a0ff" onPress={handleLogin} />
      </View>
      <View
        style={{
          flex: 0.3,
          alignContent: "center",
          alignItems: "center",
        }}
      >
        <Text style={{ margin: 10 }}>Or</Text>
        <Text style={{ margin: 10 }}>Continue with</Text>
        <TouchableOpacity onPress={() => promptAsync(promptAsync)}>
          <View style={{ flexDirection: "row" }}>
            <Text style={{ color: "#4285F4", fontSize: 24 }}>G</Text>
            <Text style={{ color: "#34A853", fontSize: 24 }}>o</Text>
            <Text style={{ color: "#FBBC05", fontSize: 24 }}>o</Text>
            <Text style={{ color: "#4285F4", fontSize: 24 }}>g</Text>
            <Text style={{ color: "#34A853", fontSize: 24 }}>l</Text>
            <Text style={{ color: "#EA4335", fontSize: 24 }}>e</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    paddingTop: 20,
    backgroundColor: "#FFFDF8",
  },
});

export default LogInScreen;
