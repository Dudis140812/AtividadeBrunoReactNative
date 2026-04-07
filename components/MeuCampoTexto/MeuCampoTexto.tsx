import { StyleSheet, View, TextInput, Text } from "react-native";

type MeuCampoTextoProps = {
  label: string;
  placeholder: string;
};

export function MeuCampoTexto({ label, placeholder }: MeuCampoTextoProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#999"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 15,
  },

  label: {
    fontSize: 16,
    marginBottom: 5,
    color: "#ffffff",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    backgroundColor: "#ffffffbe",
  },
});
export default MeuCampoTexto;