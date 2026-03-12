import { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { optionSets } from '../data/outfitRules';

function OptionGroup({ title, options, value, onChange }) {
  return (
    <View style={styles.group}>
      <Text style={styles.groupTitle}>{title}</Text>
      <View style={styles.optionWrap}>
        {options.map((item) => {
          const selected = value === item.value;

          return (
            <TouchableOpacity
              key={item.value}
              style={[styles.option, selected && styles.optionSelected]}
              onPress={() => onChange(item.value)}
            >
              <Text style={[styles.optionText, selected && styles.optionTextSelected]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

export default function SelectionFormScreen({ navigation }) {
  const [clima, setClima] = useState('templado');
  const [ocasion, setOcasion] = useState('diario');
  const [estilo, setEstilo] = useState('casual');

  const handleRecommendation = () => {
    navigation.navigate('Recomendación', {
      clima,
      ocasion,
      estilo,
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.kicker}>PERSONALIZA TU LOOK</Text>
        <Text style={styles.title}>Elige tu contexto</Text>
        <Text style={styles.subtitle}>
          Ajusta estas opciones y te sugeriremos un outfit que encaje contigo.
        </Text>

        <View style={styles.card}>
          <OptionGroup
            title="Clima"
            options={optionSets.clima}
            value={clima}
            onChange={setClima}
          />
          <OptionGroup
            title="Ocasión"
            options={optionSets.ocasion}
            value={ocasion}
            onChange={setOcasion}
          />
          <OptionGroup
            title="Estilo personal"
            options={optionSets.estilo}
            value={estilo}
            onChange={setEstilo}
          />
        </View>

        <TouchableOpacity style={styles.button} onPress={handleRecommendation}>
          <Text style={styles.buttonText}>Ver recomendación</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4F5FF',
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
    fontSize: 31,
    fontWeight: '800',
    color: '#1D1B38',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 16,
    color: '#616782',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E7E9FA',
    marginBottom: 16,
  },
  group: {
    marginBottom: 16,
  },
  groupTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#2B2D42',
    marginBottom: 10,
  },
  optionWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  option: {
    borderWidth: 1,
    borderColor: '#D5D8F0',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: '#F8F9FF',
  },
  optionSelected: {
    borderColor: '#6C63FF',
    backgroundColor: '#E5E2FF',
  },
  optionText: {
    color: '#414870',
    fontSize: 14,
    fontWeight: '500',
  },
  optionTextSelected: {
    color: '#312A91',
    fontWeight: '700',
  },
  button: {
    backgroundColor: '#6C63FF',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
