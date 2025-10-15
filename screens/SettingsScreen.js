import { StyleSheet, Text } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function SettingsScreen(){
    return(
        <SafeAreaProvider style={styles.container}>
            <Text style={styles.text}>Ajuste suas Configurações aqui</Text>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    container: {flex: 1, justifyContent: "center", alignItems: "center"},
    text: {fontSize: 24, fontWeight: "bold", marginBottom: 20},
});