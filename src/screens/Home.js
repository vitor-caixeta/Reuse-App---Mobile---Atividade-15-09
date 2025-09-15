import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator, TextInput } from 'react-native';
import { getCache, setCache } from '../services/cache';
import { fetchWeather } from '../services/api';
import { getCurrentUser } from '../services/auth';
import { fetchDicas } from '../services/tips';

export default function HomeScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [city, setCity] = useState('São Paulo');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [dicas, setDicas] = useState([]);

  useEffect(() => {
    const load = async () => {
      const u = await getCurrentUser();
      setUser(u);
      const dicas = await fetchDicas();
      setDicas(dicas);
    };
    load();
  }, []);

  const loadWeather = async () => {
    setLoading(true);
    const cached = await getCache('weather_' + city, 1000 * 60 * 10);
    if (cached) {
      setWeather(cached);
      setLoading(false);
      return;
    }
    const w = await fetchWeather(city);
    if (w) {
      setWeather(w);
      await setCache('weather_' + city, w);
    }
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.welcome}>Bem-vindo(a){user && user.email ? ', ' + user.email : ''} ao ReUse!</Text>
      <Text style={styles.subtitle}>Plataforma de reuso e desperdício</Text>

      <View style={styles.weatherContainer}>
        <TextInput value={city} onChangeText={setCity} style={styles.input} />
        <TouchableOpacity style={styles.button} onPress={loadWeather}>
          <Text style={styles.buttonText}>Buscar Clima</Text>
        </TouchableOpacity>
        {loading && <ActivityIndicator style={styles.loading} />}
        {weather && (
          <View style={styles.weatherInfo}>
            <Text style={styles.weatherText}>
              {weather.name} — {weather.weather && weather.weather[0] && weather.weather[0].description}
            </Text>
            <Text style={styles.weatherText}>Temperatura: {weather.main && weather.main.temp}°C</Text>
          </View>
        )}
      </View>

      <View style={styles.dicasContainer}>
        <Text style={styles.dicasTitle}>Dicas de Sustentabilidade</Text>
        {dicas.length > 0 ? (
          dicas.map((dica, index) => (
            <View key={index} style={styles.dicaCard}>
              <Text style={styles.dicaText}>{dica}</Text>
            </View>
          ))
        ) : (
          <Text style={styles.dicaText}>Carregando dicas...</Text>
        )}
      </View>

      <TouchableOpacity style={styles.pointsButton} onPress={() => navigation.navigate('Points', { city })}>
        <Text style={styles.buttonText}>Ver Pontos de Coleta próximos</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.profileButton} onPress={() => navigation.navigate('Profile')}>
        <Text style={styles.profileText}>Perfil / Sair</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  welcome: {
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
  },
  subtitle: {
    color: '#555',
    marginTop: 6,
    textAlign: 'center',
  },
  weatherContainer: {
    marginTop: 20,
    width: '100%',
    alignItems: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    borderRadius: 8,
    marginTop: 12,
    width: '80%',
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#2f855a',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
    width: '80%',
  },
  buttonText: {
    color: '#fff',
  },
  loading: {
    marginTop: 8,
  },
  weatherInfo: {
    marginTop: 12,
    alignItems: 'center',
  },
  weatherText: {
    fontWeight: '700',
  },
  dicasContainer: {
    marginTop: 20,
    width: '100%',
    alignItems: 'center',
  },
  dicasTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  dicaCard: {
    backgroundColor: '#f9f9f9',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    width: '80%',
  },
  dicaText: {
    textAlign: 'center',
  },
  pointsButton: {
    backgroundColor: '#285e46',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
    width: '80%',
  },
  profileButton: {
    marginTop: 16,
  },
  profileText: {
    color: '#2f855a',
  },
});
