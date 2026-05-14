import { View, Text } from "react-native";
import { StatusBar } from "expo-status-bar";

export default function Home() {
  return (
    <View className="flex-1 bg-bg items-center justify-center p-5">
      <StatusBar style="dark" />
      <View className="items-center">
        <Text className="text-primary text-[22px] font-bold tracking-tight">
          Snap & Fix
        </Text>
        <Text className="text-secondary text-[13px] font-normal mt-1">
          Point. Snap. Fix.
        </Text>
      </View>
    </View>
  );
}
