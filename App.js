// importa o criador de abas (bottom tabs) do react navigation
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

// importa o container principal de navegação do react navigation
import { NavigationContainer } from "@react-navigation/native";

// importa o enableScreens do react-native-screens para melhorar perfomance
import { enableScreens } from "react-native-screens";
import HomeScreen from "./screens/HomeScreen";
import ProfileScreen from "./screens/ProfileScreen";
import SettingsScreen from "./screens/SettingsScreen";
import { Text } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";

// ativa otimizações de telas nativas
enableScreens();

// cria o componente de navegação por abas (tab navigator)
const Tab = createBottomTabNavigator();

export default function App() {
  return (
    // provedor que gerencia o estado da navegação
    <GestureHandlerRootView>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerShown: false, //oculta o cabeçalho superior
            tabBarActiveTintColor: "#007AFF",
            tabBarInactiveTintColor: "#666",
            tabBarHideOnKeyboard: true,
            animation: "shift"
          }}
        >
          <Tab.Screen
            name="Home" //nome da rota
            component={HomeScreen} //tela associada a rota
            options={{
              tabBarIcon: ({ color, size }) => (
                <Text style={{ fontSize: size * 0.8, color }}>🏠</Text>
              ),
            }}
          />

          <Tab.Screen
            name="Perfil"
            component={ProfileScreen}
            options={{
              tabBarIcon: ({ color, size }) => (
                <Text style={{ fontSize: size * 0.8, color }}>👤</Text>
              ),
            }}
          />

          <Tab.Screen
            name="Configurações"
            component={SettingsScreen}
            options={{
              tabBarIcon: ({ color, size }) => (
                <Text style={{ fontSize: size * 0.8, color }}>👤</Text>
              ),
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}
