import { StyleSheet, View, Button } from "react-native";

type MeuBotaoProps = {
  title: string;
};

export function MeuBotao({ title }: MeuBotaoProps) {
  return (
    <View style={styles.container}>
      <Button
        title={title}
        onPress={() => {}}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
  },
});