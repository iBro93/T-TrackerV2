import React, { useState, useEffect, useContext } from "react";
import {
  View,
  StyleSheet,
  Text,
  Alert,
  Button,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import {
  GoogleAuthProvider,
  signInWithCredential,
  signInWithEmailAndPassword,
  getAuth,
} from "firebase/auth";
import { auth } from "../../firebase/firebaseConfig";
import { UserContextLogIn } from "../../user";
import * as Google from "expo-auth-session/providers/google";
import * as WebBrowser from "expo-web-browser";
import AsyncStorage from "@react-native-async-storage/async-storage";

WebBrowser.maybeCompleteAuthSession();

const LogInScreen = () => {
  const { setUser } = useContext(UserContextLogIn);
  const [request, response, promptAsync] = Google.useIdTokenAuthRequest({
    androidClientId:
      "131278776932-ieaujqu5una90es0n391b26pv6grc6l8.apps.googleusercontent.com",
  });

  const checkLocalUser = async () => {
    try {
      const user = await AsyncStorage.getItem("user");
      const userData = user ? JSON.parse(user) : null;
      if (userData) {
        setUser(userData);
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
          const loggedInUser = userCredential.user;
          setUser(loggedInUser);
          AsyncStorage.setItem("user", JSON.stringify(loggedInUser));
        })
        .catch((error) => {
          Alert.alert("Error", error.message);
        });
    }
  }, [response]);

  const navigation = useNavigation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const loggedInUser = userCredential.user;
        setUser(loggedInUser);
        AsyncStorage.setItem("user", JSON.stringify(loggedInUser));
      })
      .catch((error) => {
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
      <View style={styles.header}>
        <Text style={styles.title}>LogIn</Text>
      </View>
      <View>
        <TextInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          style={styles.input}
        />
        <TextInput
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={true}
          style={styles.input}
        />
      </View>
      <View style={styles.actions}>
        <TouchableOpacity onPress={OnPressForgetPassword}>
          <Text style={styles.link}>Forgot password?</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={OnPressCreateAccount}>
          <Text style={styles.link}>Create an account</Text>
        </TouchableOpacity>
        <Button title="Login" color="#54a0ff" onPress={handleLogin} />
      </View>
      <View style={styles.googleLogin}>
        <Text style={styles.orText}>Or</Text>
        <Text style={styles.continueWithText}>Continue with</Text>
        <TouchableOpacity onPress={() => promptAsync(promptAsync)}>
          <View style={styles.googleTextContainer}>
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
  header: {
    flex: 0.3,
    alignContent: "center",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 23,
    fontWeight: "500",
  },
  input: {
    margin: 10,
    backgroundColor: "#e0e0e0",
    width: "95%",
    height: 55,
    borderRadius: 10,
    borderColor: "black",
    borderWidth: 1,
    paddingLeft: 7,
    fontSize: 16,
  },
  actions: {
    alignContent: "center",
    alignItems: "center",
  },
  link: {
    margin: 10,
  },
  googleLogin: {
    flex: 0.3,
    alignContent: "center",
    alignItems: "center",
  },
  orText: {
    margin: 10,
  },
  continueWithText: {
    margin: 10,
  },
  googleTextContainer: {
    flexDirection: "row",
  },
});

export default LogInScreen;
