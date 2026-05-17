import {
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.button}
        onPress={() => Alert.alert('Primeiro botão pressionado')}
      >
        <Text style={styles.text}>Botão 1</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => Alert.alert('Segundo botão pressionado')}
      >
        <Text style={styles.text}>Botão 2</Text>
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
  },

  button: {
    backgroundColor: 'lightcoral',
    padding: 18,
    width: 220,
    borderRadius: 12,
    marginBottom: 20,
    alignItems: 'center',
  },

  text: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});