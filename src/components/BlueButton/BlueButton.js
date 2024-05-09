import React from "react";
import { View, Text, StyleSheet, TextInput } from "react-native";
import Icon from "react-native-vector-icons/FontAwesome";

const BlueButton = ({
  Width,
  Placeholder,
  Position,
  iconName,
  Aligning,
  Bottom,
}) => {
  return (
    <View
      style={styles.root}
      width={Width}
      position={Position}
      alignSelf={Aligning}
      bottom={Bottom}
    >
      {Placeholder && <Text style={styles.text}>{Placeholder}</Text>}
      {iconName && <Icon name={iconName} size={20} color="#FFFFFF" />}
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#54a0ff",
    borderColor: "black",
    borderWidth: 1,
    shadowColor: "grey",
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    elevation: 5,
    margin: 10,
    borderRadius: 25,
  },
  input: {
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default BlueButton;
