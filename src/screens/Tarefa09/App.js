import { Image, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Image
        source={{
          uri: 'https://i.pinimg.com/1200x/10/23/cb/1023cb88ee318861467117656b71d1b7.jpg',
        }}
        style={styles.image}
      />

      <Text style={styles.name}>Anonymous</Text>

      <Text style={styles.bio}>
        Garotinha misteriosa cheia das notas.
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
    padding: 20,
  },

  image: {
    width: 160,
    height: 160,
    borderRadius: 80,
    marginBottom: 20,
  },

  name: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
  },

  bio: {
    color: 'white',
    fontSize: 18,
    textAlign: 'center',
    marginTop: 10,
  },
});