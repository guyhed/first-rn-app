import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Tabs } from "expo-router";

export default function RootLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#4CAF50",
        headerShown: true,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="home" size={28} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="donut-demo"
        options={{
          title: "Donut Chart",
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="pie-chart" size={28} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="collapsible-demo"
        options={{
          title: "Collapsible Demo",
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="view-day" size={28} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
