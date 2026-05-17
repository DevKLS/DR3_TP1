import {
    ActivityIndicator,
    StyleSheet,
    Text,
    View,
} from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="gold" />

      <Text style={styles.text}>
        Carregando dados...
      </Text>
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
    marginTop: 15,
    fontSize: 20,
  },
});