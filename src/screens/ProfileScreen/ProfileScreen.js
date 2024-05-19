import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View, Alert } from "react-native";
import { AntDesign, MaterialIcons, FontAwesome6 } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { UserContextLogIn } from "../../user";
import { useContext } from "react";
import {
  deleteUser,
  reauthenticateWithCredential,
  EmailAuthProvider,
} from "firebase/auth";
import Dialog from "react-native-dialog";

const ProfileScreen = () => {
  const [dialogVisible, setDialogVisible] = useState(false);
  const [password, setPassword] = useState("");

  const showDialog = () => {
    setDialogVisible(true);
  };

  const handleCancel = () => {
    setDialogVisible(false);
  };

  const { user, setUser } = useContext(UserContextLogIn);
  const navigation = useNavigation();

  const handleDelete = async () => {
    try {
      if (user) {
        // Re-authenticate the user
        const credential = EmailAuthProvider.credential(
          user.email, // user's email
          password // user's password
        );
        await reauthenticateWithCredential(user, credential);

        // Now delete the user
        await deleteUser(user);
        setUser(null);

        // Display a message informing the user that their account has been deleted
        Alert.alert(
          "Account Deleted",
          "Your account has been deleted. You need to sign up again to continue.",
          [{ text: "OK" }]
        );
      }
    } catch (error) {
      console.error(error);
    }
  };

  const onPressDeleteAccount = async () => {
    showDialog();
  };

  return (
    <View style={styles.root}>
      <Dialog.Container visible={dialogVisible}>
        <Dialog.Title>Enter password</Dialog.Title>
        <Dialog.Description>
          Enter your password to confirm account deletion
        </Dialog.Description>
        <Dialog.Input
          secureTextEntry={true}
          onChangeText={(password) => setPassword(password)}
        />
        <Dialog.Button label="Cancel" onPress={handleCancel} />
        <Dialog.Button label="Delete" onPress={handleDelete} />
      </Dialog.Container>
      <View
        style={{
          flex: 0.3,
          paddingTop: 15,
          justifyContent: "flex-start",
          alignItems: "center",
        }}
      >
        <FontAwesome6 name="circle-user" size={70} color="black" />
        <Text style={{ paddingTop: 10, fontSize: 24 }}>{user.email}</Text>
      </View>
      <View
        style={{
          flex: 0.3,
          paddingTop: 15,
          justifyContent: "flex-start",
          alignItems: "center",
        }}
      >
        <Text style={{ paddingTop: 10, fontSize: 18 }}>Test account</Text>
        <Text style={{ paddingTop: 10, fontSize: 18 }}>24/05/2000</Text>
        <Text style={{ paddingTop: 10, fontSize: 18 }}>{user.email}</Text>
      </View>
      <View
        style={{
          flex: 0.3,
          paddingBottom: 20,
          justifyContent: "flex-end",
          alignItems: "center",
        }}
      >
        <Pressable onPress={onPressDeleteAccount}>
          <Text style={{ paddingTop: 10, fontSize: 16, color: "#c61010" }}>
            Delete account
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingTop: 20,
    backgroundColor: "#FFFDF8",
  },
  Top: {
    flex: 0.12,
    justifyContent: "space-between",
    flexDirection: "row",
    marginHorizontal: 10,
    alignItems: "center",
  },
});
export default ProfileScreen;
