import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [contador, setContador] = useState(0);

  function diminuir() {
    if (contador > 0) {
      setContador(contador - 1);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Contador: {contador}
      </Text>

      <Button
        title="Aumentar"
        onPress={() => setContador(contador + 1)}
      />

      <View style={styles.space} />

      <Button
        title="Diminuir"
        onPress={diminuir}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'darkslategray',
    justifyContent: 'center',
    alignItems: 'center',
  },

  text: {
    color: 'white',
    fontSize: 30,
    marginBottom: 20,
  },

  space: {
    marginTop: 15,
  },
});