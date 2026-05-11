import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, Image } from 'react-native';

export default function App() {
  return (
    <ScrollView style={styles.container}>
      <StatusBar style="auto" />
      
      <View style={styles.header}>
        <img src="https://i.postimg.cc/mkYk1dXT/Gemini-Generated-Image-mzmaoimzmaoimzma-removebg-preview.png" alt="Logo_Trans_Mueller" width="240" height="80" />
        <Text style={styles.headerTopText}>TRANSPORTES MARÍTIMOS</Text>
      </View>

      <View style={styles.titleContainer}>
        <Text style={styles.mainTitle}>DESCUBRA O DESTINO DA ILHA DE TÍPORA</Text>
        <View style={styles.titleUnderline} />
        <Text style={styles.introText}>
          Um refúgio isolado e exclusivo no oceano, a cerca de 250 quilometros da costa do Espírito Santo, 
          onde a tradição e a serenidade da natureza proporcionam o descanso perfeito, junto da intrigante história
          da ilha, iniciada a mais de 150 anos pelo famoso pintor Constantino Moretti, que construiu sua infame mansão
          logo ali.
        </Text>
      </View>

      <View style={styles.card}>
        <Image 
          source={{ uri: 'https://static.wikia.nocookie.net/ordemparanormal/images/5/5d/Farol_de_Tipora_abertura.png/revision/latest?cb=20220821233217&path-prefix=pt-br' }} 
          style={styles.cardImage} 
        />
        <Text style={styles.sectionSubtitle}>O Histórico Farol</Text>
        <Text style={styles.sectionText}>
          O ponto mais alto da ilha abriga uma construção secular que serve como guia para todos os navegantes da região. 
          A vista panorâmica do topo oferece uma contemplação única do horizonte e do encontro das ondas com as rochas.
        </Text>
      </View>

      <View style={styles.card}>
        <Image 
          source={{ uri: 'https://static.wikia.nocookie.net/ordemparanormal/images/3/35/Mans%C3%A3o_dos_Moretti_abertura.png/revision/latest?cb=20220913020056&path-prefix=pt-br' }} 
          style={styles.cardImage} 
        />
        <Text style={styles.sectionSubtitle}>A magnífica Mansão</Text>
        <Text style={styles.sectionText}>
          A Mansão dos Moretti é um exemplo impressionante de arquitetura eclética, construída no início do século XX. 
          Sua fachada imponente e seus jardins cuidadosamente planejados oferecem um cenário único para explorar.
        </Text>
      </View>

      <View style={styles.card}>
        <Image 
          source={{ uri: 'https://static.wikia.nocookie.net/ordemparanormal/images/5/5c/Arte_do_Constantino_Moretti.png/revision/latest?cb=20220709210839&path-prefix=pt-br' }} 
          style={styles.cardImage} 
        />
        <Text style={styles.sectionSubtitle}>O Pintor</Text>
        <Text style={styles.sectionText}>
          Constantino Moretti foi um pintor renomado que contribuiu significativamente para a história da ilha. 
          Suas obras refletem a beleza natural e a visão única que ele tinha de diferentes aspesctos da vida, 
          sempre focando em apreciar o momento, influência direta de suas vivências na região.
        </Text>
      </View>
      
      <View style={styles.card}>
        <Image 
          source={{ uri: 'https://static.wikia.nocookie.net/ordemparanormal/images/8/8d/Casa_Pescador_de_Tipora_abertura.png/revision/latest?cb=20220824014815&path-prefix=pt-br' }} 
          style={styles.cardImage} 
        />
        <Text style={styles.sectionSubtitle}>Trilhas e Paisagens</Text>
        <Text style={styles.sectionText}>
          Explore a vegetação densa e os penhascos majestosos através de caminhos preservados. 
          O ambiente é ideal para aqueles que buscam o silêncio absoluto e uma conexão genuína 
          com a fauna e flora costeira em sua forma mais pura.
        </Text>
      </View>

      <View style={styles.card}>
        <Image 
          source={{ uri: 'https://static.wikia.nocookie.net/ordemparanormal/images/2/2e/Ilha_de_Tipora_abertura.png/revision/latest?cb=20220815002241&path-prefix=pt-br' }} 
          style={styles.cardImage} 
        />
        <Text style={styles.sectionSubtitle}>Sua Travessia Conosco</Text>
        <Text style={styles.sectionText}>
          A frota Trans Mueller opera regularmente para garantir que sua chegada à ilha seja confortável e segura. 
          Desfrute da brisa marinha durante o trajeto e comece sua experiência de turismo muito antes de desembarcar 
          em nosso porto.
        </Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>&copy; 2020 TRANS MUELLER VIAGENS E TURISMO</Text>
        <Text style={styles.footerText}>Por Dalmo Magno, Trans Mueller Ltda.</Text>
        <Text style={styles.footerLinks}>Agendamento  |  Termos de Uso  |  Sobre Nós  |  Contatos</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#283438',
  },
  header: {
    paddingTop: 30,
    paddingBottom: 25,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#d2c6a4',
  },
  headerTopText: {
    color: '#c23616',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  titleContainer: {
    padding: 30,
    alignItems: 'center',
  },
  mainTitle: {
    color: '#f5f6fa',
    fontSize: 26,
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: 1,
  },
  titleUnderline: {
    width: 60,
    height: 3,
    backgroundColor: '#c23616',
    marginTop: 10,
    marginBottom: 20,
    borderRadius: 0,
  },
  introText: {
    color: '#a4b0be',
    textAlign: 'center',
    lineHeight: 22,
    fontSize: 14,
  },
  card: {
    backgroundColor: '#09371c',
    marginHorizontal: 20,
    marginBottom: 25,
    padding: 15,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#2f674f',
  },
  cardImage: {
    width: '100%',
    height: 200,
    borderRadius: 2,
    marginBottom: 15,
  },
  sectionSubtitle: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    textTransform: 'uppercase',
  },
  sectionText: {
    color: '#ced6e0',
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'justify',
  },
  footer: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#1b0f01',
  },
  footerText: {
    color: '#c2c8d4',
    fontSize: 10,
    fontWeight: 'bold',
  },
  footerLinks: {
    color: '#747d8c',
    fontSize: 10,
    marginTop: 5,
  },
}
);