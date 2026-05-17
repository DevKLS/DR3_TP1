import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function App() {
  const imagens = [
    'https://i.pinimg.com/736x/a5/9c/ed/a59cedeac62bb2c1b8f3640be5f86152.jpg',
    'https://i.pinimg.com/736x/95/50/2f/95502f8bd3016b4525db55285b95d6d7.jpg',
    'https://i.pinimg.com/736x/29/12/85/291285a1055254a94c0a0bd8877601da.jpg',
  ];

  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {imagens.map((img, index) => (
          <View key={index} style={styles.card}>
            <Image source={{ uri: img }} style={styles.image} />
            <Text style={styles.text}>
              Imagem {index + 1}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'darkslategray',
    justifyContent: 'center',
  },

  card: {
    margin: 15,
    alignItems: 'center',
  },

  image: {
    width: 300,
    height: 200,
    borderRadius: 10,
  },

  text: {
    color: 'white',
    marginTop: 10,
    fontSize: 18,
  },
});