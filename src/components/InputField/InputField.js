import React from "react";
import { View, Text, StyleSheet, TextInput } from "react-native";

const InputField = ({ placeholder, flex, width, value, setValue }) => {
  return (
    <View style={styles.root} flex={flex} width={width}>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        value={value}
        onChange={setValue}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#e0e0e0",
    borderColor: "black",
    borderWidth: 1,
    shadowColor: "grey",
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    elevation: 5,
    margin: 5,
  },
  input: {
    paddingLeft: 10,
    width: "100%",
    height: "100%",
    textAlign: "left",
    fontSize: 16,
  },
});

export default InputField;
