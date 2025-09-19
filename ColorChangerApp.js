import React, { useState } from "react";
import { View, Text, Button } from "react-native";

export default function ColorChangerApp() {
  const [bgColor, setBgColor] = useState("white");

  return (
    <View style={{ backgroundColor: bgColor, flex:1,padding: 20 ,gap :10 ,justifyContent : 'left'}}>
      <Text>Color Changer App</Text>
      <Button title="White" onPress={() => setBgColor("white")} />
      <Button title="Light Blue" onPress={() => setBgColor("lightblue")} />
      <Button title="Light Green" onPress={() => setBgColor("lightgreen")} />
    </View>
  );
}