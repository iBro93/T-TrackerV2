import React, { useState } from "react";
import { View, StyleSheet, Text, Alert } from "react-native";
import InputField from "../../components/InputField";
import BlueButton from "../../components/BlueButton";
import { useNavigation } from "@react-navigation/native";
import { TouchableOpacity } from "react-native-gesture-handler";

const LogInScreen = ({ promptAsync }) => {
  const navigation = useNavigation();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  //const navigation = useNavigation();

  const handleLogin = () => {
    // Handle login logic here
  };

  const OnPressCreateAccount = () => {
    //navigation.navigate("CreateAccount");
  };

  const OnPressForgetPassword = () => {
    Alert.alert("Please contact support");
  };

  const onPressWithoutAccount = () => {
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

      <View style={{ flex: 0.18 }}>
        <InputField
          placeholder="Email"
          value={username}
          onChangeText={setUsername}
          flex={0.9}
        />
        <InputField
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          flex={0.9}
        />
      </View>
      <View
        style={{
          flex: 0.3,
          alignContent: "center",
          alignItems: "center",
        }}
      >
        <TouchableOpacity onPress={OnPressForgetPassword}>
          <Text style={{ margin: 10 }}>Forgot password?</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() =>
            // navigation.navigate("CreateAccount")
            Alert.alert("Please contact support")
          }
        >
          <Text style={{ margin: 10 }}>Create an account</Text>
        </TouchableOpacity>
        <BlueButton Placeholder="Log In" Width={"30%"} Aligning={"center"} />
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
        <TouchableOpacity onPress={() => promptAsync()}>
          <View style={{ flexDirection: "row" }}>
            <Text style={{ color: "#4285F4", fontSize: 24 }}>G</Text>
            <Text style={{ color: "#34A853", fontSize: 24 }}>o</Text>
            <Text style={{ color: "#FBBC05", fontSize: 24 }}>o</Text>
            <Text style={{ color: "#4285F4", fontSize: 24 }}>g</Text>
            <Text style={{ color: "#34A853", fontSize: 24 }}>l</Text>
            <Text style={{ color: "#EA4335", fontSize: 24 }}>e</Text>
          </View>
        </TouchableOpacity>
        <View style={{ paddingTop: 50 }}>
          <TouchableOpacity onPress={onPressWithoutAccount}>
            <Text>Continue without account</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    paddingTop: 20,
  },
});

export default LogInScreen;
