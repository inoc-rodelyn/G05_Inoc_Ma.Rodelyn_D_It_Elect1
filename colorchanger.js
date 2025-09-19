import React, { useState } from "react";
import { View, Text, Button } from "react-native";

export default function ColorChangerApp() {
  const [bgColor, setBgColor] = useState("white");

  return (
    <View style={{ backgroundColor: bgColor, padding: 20 }}>
      <Text>Color Changer App</Text>
      <Button title="White" onPress={() => setBgColor("white")} />
      <Button title="Light Blue" onPress={() => setBgColor("lightblue")} />
      <Button title="Light Green" onPress={() => setBgColor("lightgreen")} />
    </View>
  );
}