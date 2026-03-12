import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.badge}>STYLIST EN TU BOLSILLO</Text>
        <Text style={styles.title}>Asesoría de Vestimenta</Text>
        <Text style={styles.subtitle}>
          Te ayudamos a elegir un look según el clima, la ocasión y tu estilo personal.
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>¿Qué obtendrás?</Text>
          <Text style={styles.cardItem}>• Recomendación personalizada en segundos</Text>
          <Text style={styles.cardItem}>• Combinaciones de outfit listas para usar</Text>
          <Text style={styles.cardItem}>• Experiencia simple y moderna</Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Formulario')}
        >
          <Text style={styles.buttonText}>Comenzar ahora</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4F5FF',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#E3E6FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    color: '#4D46C5',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 12,
  },
  title: {
    fontSize: 34,
    fontWeight: '800',
    color: '#201D4A',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 17,
    color: '#5F6585',
    lineHeight: 25,
    marginBottom: 24,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#E7E9FA',
  },
  cardTitle: {
    color: '#2A2F4F',
    fontWeight: '700',
    fontSize: 17,
    marginBottom: 8,
  },
  cardItem: {
    color: '#4E5679',
    fontSize: 15,
    lineHeight: 24,
  },
  button: {
    backgroundColor: '#6C63FF',
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
});
