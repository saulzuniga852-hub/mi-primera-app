import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { getOutfitImage, getOutfitRecommendation, optionSets } from '../data/outfitRules';

const getLabel = (key, value) => {
  return optionSets[key].find((item) => item.value === value)?.label ?? value;
};

export default function RecommendationScreen({ navigation, route }) {
  const { clima, ocasion, estilo } = route.params;
  const recommendation = getOutfitRecommendation({ clima, ocasion, estilo });
  const imageUri = getOutfitImage({ clima, ocasion });

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.kicker}>RECOMENDACIÓN PERSONALIZADA</Text>
        <Text style={styles.title}>Tu outfit ideal de hoy</Text>

        <View style={styles.imageCard}>
          <Image source={{ uri: imageUri }} style={styles.image} />
          <View style={styles.overlayBadge}>
            <Text style={styles.overlayBadgeText}>{getLabel('ocasion', ocasion)}</Text>
          </View>
        </View>

        <View style={styles.chipsRow}>
          <View style={styles.chip}>
            <Text style={styles.chipText}>{getLabel('clima', clima)}</Text>
          </View>
          <View style={styles.chip}>
            <Text style={styles.chipText}>{getLabel('estilo', estilo)}</Text>
          </View>
        </View>

        <View style={styles.recommendationCard}>
          <Text style={styles.recommendationLabel}>Sugerencia</Text>
          <Text style={styles.recommendation}>{recommendation}</Text>
        </View>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.navigate('Formulario')}
        >
          <Text style={styles.primaryButtonText}>Probar otra combinación</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F3F4FF',
  },
  container: {
    padding: 20,
    paddingBottom: 30,
  },
  kicker: {
    fontSize: 12,
    letterSpacing: 1.4,
    fontWeight: '700',
    color: '#6C63FF',
    marginBottom: 6,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#1D1B38',
    marginBottom: 18,
  },
  imageCard: {
    borderRadius: 20,
    overflow: 'hidden',
    position: 'relative',
    marginBottom: 14,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.16,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 14,
  },
  image: {
    width: '100%',
    height: 250,
  },
  overlayBadge: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    backgroundColor: 'rgba(29,27,56,0.78)',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
  },
  overlayBadgeText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  chipsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 14,
  },
  chip: {
    backgroundColor: '#E2E5FF',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
  },
  chipText: {
    color: '#393287',
    fontWeight: '700',
    fontSize: 13,
  },
  recommendationCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#ECEEFF',
  },
  recommendationLabel: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 8,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  recommendation: {
    fontSize: 19,
    lineHeight: 29,
    color: '#22223B',
    fontWeight: '500',
  },
  primaryButton: {
    backgroundColor: '#6C63FF',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
