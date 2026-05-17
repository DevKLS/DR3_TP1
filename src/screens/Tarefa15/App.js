import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function App() {
  const noticias = [
    {
      titulo: 'Nova produção da Marvel Studios e Sony Pictures',
      descricao: 'Filme Homem-Aranha: Um novo dia (Homem-Aranha 4) estreia em 30 de julho de 2026 em todos os cinemas Brasileiros.',
      imagem: 'https://midias.romanews.com.br/2026/03/18/novo-filme-do-homem-aranha-ganha-trailer-e-aposta-em-recomeo-do-heri-nas-telonas-jli6ioj.jpg',
    },

    {
      titulo: 'Um surto de hantavírus em um cruzeiro',
      descricao: 'Um surto de hantavírus em um navio de cruzeiro na Argentina gerou alertas internacionais, com três mortes confirmadas. No Brasil, sete casos e uma morte foram registrados em 2026, sendo o óbito em Minas Gerais, um caso isolado e sem relação com o navio. A doença tem alta letalidade, mas a transmissão humano-humano é rara.',
      imagem: 'https://spximagem.com.br/wp-content/uploads/2026/05/spx-clinica-spx-imagem-pandemia-de-hantavirus-no-brasil.jpg',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      {noticias.map((item, index) => (
        <View key={index} style={styles.card}>
          <Image
            source={{ uri: item.imagem }}
            style={styles.image}
          />

          <Text style={styles.title}>
            {item.titulo}
          </Text>

          <Text style={styles.description}>
            {item.descricao}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'darkslategray',
    padding: 15,
  },

  card: {
    backgroundColor: '#2f4f4f',
    borderWidth: 1,
    borderColor: 'white',
    borderRadius: 10,
    marginBottom: 20,
    padding: 10,
  },

  image: {
    width: '100%',
    height: 280,
    borderRadius: 10,
  },

  title: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 10,
  },

  description: {
    color: 'white',
    fontSize: 16,
    marginTop: 5,
  },
});