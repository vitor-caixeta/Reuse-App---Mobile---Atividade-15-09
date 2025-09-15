import React, {useEffect, useState} from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { getCache, setCache } from '../services/cache';
import { fetchCollectionPoints } from '../services/api';
import axios from 'axios';

// Simple geocoding via Nominatim to convert city name to lat/lon
const geocodeCity = async (city) => {
  try {
    const res = await axios.get('https://nominatim.openstreetmap.org/search', {
      params: { q: city, format: 'json', limit: 1 }
    });
    if (res.data && res.data.length) {
      const { lat, lon } = res.data[0];
      return { lat: parseFloat(lat), lon: parseFloat(lon) };
    }
    return null;
  } catch (e) {
    console.error('geocodeCity', e);
    return null;
  }
};

export default function PointsScreen({route}) {
  const initialCity = route?.params?.city || 'São Paulo';
  const [city, setCity] = useState(initialCity);
  const [points, setPoints] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadPoints();
  }, []);

  const loadPoints = async () => {
    setLoading(true);
    try {
      const cached = await getCache('points_' + city, 1000 * 60 * 30);
      if (cached) {
        setPoints(cached);
        setLoading(false);
        return;
      }
      const geo = await geocodeCity(city);
      if (!geo) {
        Alert.alert('Erro', 'Não foi possível localizar a cidade.');
        setLoading(false);
        return;
      }
      const items = await fetchCollectionPoints(geo.lat, geo.lon, 5000);
      setPoints(items);
      await setCache('points_' + city, items);
    } catch (e) {
      console.error('loadPoints', e);
    }
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pontos de Coleta — {city}</Text>
      <View style={{flexDirection:'row', marginBottom:12}}>
        <TextInput value={city} onChangeText={setCity} style={styles.input} />
        <TouchableOpacity style={styles.btn} onPress={loadPoints}><Text style={{color:'#fff'}}>Buscar</Text></TouchableOpacity>
      </View>
      {loading ? <ActivityIndicator /> : (
        <FlatList data={points} keyExtractor={(item, idx)=>String(idx)} renderItem={({item})=>(
          <View style={styles.card}>
            <Text style={{fontWeight:'700'}}>{item.name}</Text>
            <Text>Lat: {item.lat?.toFixed(5)} Lon: {item.lon?.toFixed(5)}</Text>
          </View>
        )} ListEmptyComponent={<Text>Nenhum ponto encontrado.</Text>} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center', },
  title: { fontSize:20, fontWeight:'700', marginBottom:8 },
  input: { flex:1, borderWidth:1, borderColor:'#ddd', padding:10, borderRadius:8 },
  btn: { marginLeft:8, backgroundColor:'#2f855a', padding:10, borderRadius:8, justifyContent:'center' },
  card: { padding:12, borderWidth:1, borderColor:'#eee', borderRadius:8, marginBottom:8 }
});
