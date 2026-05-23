import "react-native-gesture-handler";
import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AppNavigator } from "./src/navigation/AppNavigator";
import { AppProvider, useAppStore } from "./src/store/AppStore";
import { makeNavigationTheme } from "./src/theme/navigation";

function AppShell() {
  const { theme, colorScheme } = useAppStore();

  return (
    <NavigationContainer theme={makeNavigationTheme(theme)}>
      <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />
      <AppNavigator />
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <AppShell />
      </AppProvider>
    </SafeAreaProvider>
  );
}
