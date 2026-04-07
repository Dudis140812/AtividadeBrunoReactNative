import { StyleSheet, Image } from "react-native";

type MeuCabecalhoProps = {
  uri_imagem: string;
};

export default function MeuCabecalho({ uri_imagem }: MeuCabecalhoProps) {
  return (
    <Image
      style={estilo.imagem}
      source={{ uri: uri_imagem }}
    />
  );
}

const estilo = StyleSheet.create({
  imagem: {
    width: 50,
    height: 50,
  },
});