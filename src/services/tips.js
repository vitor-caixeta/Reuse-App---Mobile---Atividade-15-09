import AsyncStorage from '@react-native-async-storage/async-storage';
import dicasData from './tips.json';

const CACHE_KEY = 'dicas_sustentabilidade';
const CACHE_TTL = 1000 * 60 * 60 * 24;

export const fetchDicas = async () => {
  try {
    const cached = await AsyncStorage.getItem(CACHE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Date.now() - parsed.timestamp < CACHE_TTL) return parsed.data;
    }

    const shuffled = [...dicasData].sort(() => 0.5 - Math.random());
    const data = shuffled.slice(0, 2);
    await AsyncStorage.setItem(CACHE_KEY, JSON.stringify({ data, timestamp: Date.now() }));
    return data;
  } catch (e) {
    console.error('fetchDicas', e);
    return [];
  }
};
