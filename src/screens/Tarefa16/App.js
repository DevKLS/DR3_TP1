import { useState } from 'react';
import {
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

export default function App() {
  const [feedback, setFeedback] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        Digite seu feedback:
      </Text>

      <TextInput
        style={styles.input}
        multiline
        value={feedback}
        onChangeText={setFeedback}
        placeholder="Escreva aqui..."
        placeholderTextColor="#ccc"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'darkslategray',
    padding: 20,
    justifyContent: 'center',
  },

  label: {
    color: 'white',
    fontSize: 20,
    marginBottom: 10,
  },

  input: {
    backgroundColor: '#444',
    color: 'white',
    borderRadius: 10,
    padding: 15,
    height: 150,
    textAlignVertical: 'top',
  },
});