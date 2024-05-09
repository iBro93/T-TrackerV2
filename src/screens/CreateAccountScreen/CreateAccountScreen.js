import React, { useState } from "react";
import {
  View,
  StyleSheet,
  Text,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import InputField from "../../components/InputField";
import BlueButton from "../../components/BlueButton";
import { AntDesign } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

const CreateAccountScreen = () => {
  const [userFname, setUserFname] = useState("");
  const [userLname, setUserLname] = useState("");
  const [userAge, setUserAge] = useState(0);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleCreateAccount = () => {
    // Handle account creation here
  };

  const navigation = useNavigation();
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

        <View style={{ flex: 0.066, flexDirection: "row" }}>
          <InputField
            placeholder="First Name"
            value={userFname}
            onChangeText={setUserFname}
            flex={1}
          />
          <InputField
            placeholder="Last Name"
            value={userLname}
            onChangeText={setUserLname}
            secureTextEntry
            flex={1}
          />
        </View>
        <View style={{ flex: 0.2 }}>
          <InputField
            placeholder="Date of Birth"
            value={userAge}
            onChangeText={setUserAge}
            flex={1}
          />
          <InputField
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            flex={1}
          />
          <InputField
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            flex={1}
          />
        </View>
        <View
          style={{
            flex: 0.1,
            alignContent: "center",
            alignItems: "center",
          }}
        >
          <BlueButton Placeholder="Create" Width={"30%"} Aligning={"center"} />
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
  },
  Top: {
    flex: 0.09,
    paddingLeft: 10,
    justifyContent: "center",
    alignContent: "flex-start",
    alignItems: "flex-start",
    backgroundColor: "red",
  },
});

export default CreateAccountScreen;
