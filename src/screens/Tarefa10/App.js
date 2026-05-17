import { FlatList, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const itens = [
    'Arroz',
    'Feijão',
    'Macarrão',
    'Leite',
    'Pão',
    'Ovos',
    'Frango',
    'Carne',
    'Peixe',
    'Legumes',
  ];

  return (
    <View style={styles.container}>
      <FlatList
        data={itens}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <Text style={styles.item}>{item}</Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'darkslategray',
    padding: 20,
  },

  item: {
    color: 'white',
    fontSize: 22,
    marginBottom: 15,
  },
});