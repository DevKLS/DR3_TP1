import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button1}>
        <Text style={styles.text}>Botão Roxo</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button2}>
        <Text style={styles.text}>Botão Verde</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button3}>
        <Text style={styles.text}>Botão Largura Total</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'darkslategray',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  text: {
    color: 'white',
    fontWeight: 'bold',
  },

  button1: {
    backgroundColor: 'purple',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    width: 200,
    alignItems: 'center',
  },

  button2: {
    backgroundColor: 'seagreen',
    padding: 20,
    borderRadius: 30,
    marginBottom: 15,
    width: 220,
    alignItems: 'center',
  },

  button3: {
    backgroundColor: 'turquoise',
    padding: 20,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
  },
});