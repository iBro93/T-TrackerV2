import React, { useState, useEffect } from "react";
import { View, Button, Platform } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import * as Notifications from "expo-notifications";

const DateTimePickerComponent = () => {
  useEffect(() => {
    // Log the Expo push token when the component mounts
    (async () => {
      const { status: existingStatus } =
        await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;
      if (existingStatus !== "granted") {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }
      if (finalStatus !== "granted") {
        console.log("Notification permission not granted");
        return;
      }
      const token = (await Notifications.getExpoPushTokenAsync()).data;
      console.log("Expo push token:", token);
    })();
  }, []);

  const [dateTime, setDateTime] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);

  const onChange = (event, selectedDateTime) => {
    const currentDate = selectedDateTime || dateTime;
    setShowPicker(Platform.OS === "ios");
    setDateTime(currentDate);
  };

  const scheduleNotification = async () => {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Reminder",
        body: "Do your Task",
      },
      trigger: {
        date: dateTime,
      },
    });
    alert("Notification scheduled!");
  };

  const showDateTimePicker = () => {
    setShowPicker(true);
  };

  return (
    <View>
      <View style={{ marginVertical: 10 }}>
        <Button onPress={showDateTimePicker} title="Select Date & Time" />
      </View>
      {showPicker && (
        <DateTimePicker
          value={dateTime}
          mode="datetime"
          is24Hour={true}
          display="default"
          onChange={onChange}
        />
      )}
      <View style={{ marginVertical: 10 }}>
        <Button onPress={scheduleNotification} title="Set Notification" />
      </View>
    </View>
  );
};

export default DateTimePickerComponent;
