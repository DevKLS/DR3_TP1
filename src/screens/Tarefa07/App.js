import { useState } from 'react';
import {
  Alert,
  Button,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function App() {
  const [mensagem, setMensagem] = useState('');

  function mostrarMensagem(texto) {
    Alert.alert('Interação', texto);

    setMensagem(texto);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Personalização de Botões
      </Text>

      <Button
        title="Botão 1 - Roxo"
        color="purple"
        onPress={() =>
          mostrarMensagem('Você clicou no Botão Roxo')
        }
      />

      <View style={styles.space} />

      <Button
        title="Botão 2 - Verde"
        color="green"
        onPress={() =>
          mostrarMensagem('Você clicou no Botão Verde')
        }
      />

      <View style={styles.space} />

      <Button
        title="Botão 3 - Azul"
        color="royalblue"
        onPress={() =>
          mostrarMensagem('Você clicou no Botão Azul')
        }
      />

      {mensagem !== '' && (
        <Text style={styles.message}>
          {mensagem}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'darkslategray',
    justifyContent: 'center',
    padding: 20,
  },

  title: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 40,
  },

  space: {
    marginBottom: 20,
  },

  message: {
    color: 'white',
    fontSize: 20,
    textAlign: 'center',
    marginTop: 40,
    fontWeight: 'bold',
  },
});