import { useState } from 'react';
import {
  Alert,
  Button,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

export default function App() {
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');
  const [mensagem, setMensagem] = useState('');

  function validarLogin() {
    if (usuario.trim() !== '' && senha.trim() !== '') {
      Alert.alert('Sucesso', 'Login realizado com sucesso!');

      setMensagem('Login realizado com sucesso!');
    } else {
      Alert.alert('Erro', 'Preencha usuário e senha.');

      setMensagem('Preencha usuário e senha.');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <TextInput
        placeholder="Usuário"
        placeholderTextColor="#ccc"
        style={styles.input}
        value={usuario}
        onChangeText={setUsuario}
      />

      <TextInput
        placeholder="Senha"
        placeholderTextColor="#ccc"
        secureTextEntry
        style={styles.input}
        value={senha}
        onChangeText={setSenha}
      />

      <View style={styles.buttonContainer}>
        <Button title="Entrar" onPress={validarLogin} />
      </View>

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
    padding: 25,
  },

  title: {
    color: 'white',
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },

  input: {
    backgroundColor: '#444',
    color: 'white',
    padding: 15,
    marginBottom: 15,
    borderRadius: 10,
    fontSize: 16,
  },

  buttonContainer: {
    marginTop: 10,
    borderRadius: 10,
    overflow: 'hidden',
  },

  message: {
    color: 'white',
    fontSize: 18,
    textAlign: 'center',
    marginTop: 25,
    fontWeight: 'bold',
  },
});