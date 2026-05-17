import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function App() {
  const cores = [
    'darkslategray',
    'yellowgreen',
    'purple',
    'crimson',
    'midnightblue',
    'olive',
    'darkred',
    'orange',
    'pink',
    'teal',
  ];

  const [corFundo, setCorFundo] = useState('darkslategray');

  function mudarCor() {
    const indiceAleatorio = Math.floor(
      Math.random() * cores.length
    );

    const novaCor = cores[indiceAleatorio];

    setCorFundo(novaCor);
  }

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: corFundo },
      ]}
    >
      <Text style={styles.title}>
        Pressione para mudar a cor
      </Text>

      <Pressable
        style={styles.button}
        onPress={mudarCor}
      >
        <Text style={styles.buttonText}>
          Clique aqui
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  title: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },

  button: {
    backgroundColor: 'white',
    paddingVertical: 18,
    paddingHorizontal: 35,
    borderRadius: 14,
  },

  buttonText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'black',
  },
});