import React from "react";
import { View, Text, TouchableOpacity } from "react-native";

const CustomCheckbox = ({ isChecked, onCheck, Size, Color, RingColor }) => {
  return (
    <TouchableOpacity
      onPress={onCheck}
      style={{ flexDirection: "row", alignItems: "center" }}
    >
      <View
        style={{
          height: Size,
          width: Size,
          borderRadius: Size / 2,
          borderWidth: 2,
          borderColor: isChecked ? RingColor : Color,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: isChecked ? "darkgray" : "white",
        }}
      >
        {isChecked ? (
          <View
            style={{
              height: 23,
              width: 23,
              borderRadius: 12,
            }}
          />
        ) : null}
      </View>
    </TouchableOpacity>
  );
};

export default CustomCheckbox;
