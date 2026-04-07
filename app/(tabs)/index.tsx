import MeuHeader from '@/components/Header/Header';
import MeuCabecalho from '@/components/MeuCabecalho/MeuCabecalho';
import MeuCampoTexto from '@/components/MeuCampoTexto/MeuCampoTexto';
import PageView from '@/components/PageView/PageView';
import { View, Button } from 'react-native';

const App = () => {
  return (
    <View style={{ flex: 1 }}>

      <MeuHeader>
        <MeuCabecalho uri_imagem="https://reactnative.dev/img/tiny_logo.png" />
      </MeuHeader>

      <PageView>
        <MeuCampoTexto 
          label="Email"
          placeholder="Digite seu email"
        />

        <MeuCampoTexto 
          label="Senha"
          placeholder="Digite sua senha"
        />

        <Button
          title="Entrar"
          onPress={() => {}}
        />
      </PageView>

    </View>
  );
};

export default App;