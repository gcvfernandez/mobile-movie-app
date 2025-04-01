import { Link } from "expo-router";
import { Text, View, Button } from "react-native";

export default function Index() {
  return (
    <>
    <View className="flex-1 justify-center items-center">
      <Text className="text-5xl text-primary font-bold" >Welcome!</Text>
      {/* <Button title="Learn More" color="#841584" accessibilityLabel="Learn more about this purple button"/> */}
    </View>
    </>
  );
}
