import { StatusBar, Text, TouchableOpacity, View } from "react-native";
import { createStyles, useTheme } from "react-native-buildstrap";
import { CustomStyles } from "../Styles/CustomStyles"
import { Ionicons } from "@expo/vector-icons";

export default function HomeScreen() {
  const styles = createStyles(CustomStyles());
  const { toggleTheme, isDark } = useTheme();
  return (
    <View style={[styles.container, styles.bgToggle]}>
      <Text style={[styles.textToggle, styles.mb1]}>Pagina Inicial</Text>
      <TouchableOpacity
        onPress={toggleTheme}
        style={[styles.bgPrimary, styles.px2, styles.py1, styles.roundedCircle]}
      >
        <Text style={[styles.textLight]}>Troca Tema</Text>
        {isDark ? (
          <Ionicons name="sunny" size={20} color="white" />
        ) : (
          <Ionicons name="moon" size={20} color="white" />
        )}
      </TouchableOpacity>
      <Text style={[styles.mt2, styles.text]}>Meu estilo próprio</Text>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />
    </View>
  );
}
