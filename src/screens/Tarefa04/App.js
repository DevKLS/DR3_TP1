import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function App() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>
        Lugares do Brasil que quero conhecer
      </Text>

      <View style={styles.card}>
        <Text style={styles.item}>Jalapão - TO</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.item}>Gramado - RS</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.item}>Fernando de Noronha - PE</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.item}>Lençóis Maranhenses - MA</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.item}>Florianópolis - SC</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.item}>Bonito - MS</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.item}>Salvador - BA</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.item}>Foz do Iguaçu - PR</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.item}>Jericoacoara - CE</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.item}>Chapada Diamantina - BA</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'darkslategray',
    padding: 20,
  },

  title: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
  },

  card: {
    backgroundColor: '#355c5c',
    padding: 18,
    borderRadius: 14,
    marginBottom: 15,
  },

  item: {
    color: 'white',
    fontSize: 20,
    fontWeight: '500',
  },
});