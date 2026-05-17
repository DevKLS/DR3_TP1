import {
  Image,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Image
        source={{
          uri: 'https://i.pinimg.com/1200x/b4/9f/d2/b49fd224872c6283f2fe2c0b94149410.jpg',
        }}
        style={styles.image}
      />

      <Text style={styles.description}>
        Imagem de um pôr do sol qualquer.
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
    width: '100%',
    height: 300,
    resizeMode: 'contain',
    borderRadius: 12,
  },

  description: {
    color: 'white',
    fontSize: 18,
    textAlign: 'center',
    marginTop: 20,
    fontWeight: '500',
  },
});