import { Stack } from "expo-router";
import "@/global.css";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: "#0f172a",
        },
        headerTintColor: "#f8fafc",
        headerTitleStyle: {
          fontWeight: "bold",
          fontSize: 18,
        },
        headerTitleAlign: "center",
        headerShadowVisible: false,
        animation: "slide_from_right",
      }}
    >
      <Stack.Screen 
        name="index" 
        options={{ title: "🎓NoteX" }} 
      />

      <Stack.Screen 
        name="subject" 
        options={{ title: "📚 SUBJECTS" }} 
      />
    </Stack>
  );
}
