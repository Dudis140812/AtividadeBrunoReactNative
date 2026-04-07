import { StyleSheet, View } from "react-native";
type MeuHeaderProps = {
     children : React.ReactNode;
};

const MeuHeader = ({children}: MeuHeaderProps) => {
   return <View style = {estilo.pagina}>{children}</View>;
};
const estilo = StyleSheet.create({
  pagina: {
    width: "100%",
    padding: 20,
    alignItems: "center",
    backgroundColor: "#1E293B",
  },
});

export default MeuHeader;