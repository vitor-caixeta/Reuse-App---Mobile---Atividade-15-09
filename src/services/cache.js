import AsyncStorage from '@react-native-async-storage/async-storage';

export const setCache = async (key, data) => {
  try {
    const payload = { _ts: Date.now(), data };
    await AsyncStorage.setItem(key, JSON.stringify(payload));
  } catch (e) {
    console.error('setCache', e);
  }
};

export const getCache = async (key, ttl = 1000 * 60 * 60) => {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed._ts) return parsed.data;
    const age = Date.now() - parsed._ts;
    if (age > ttl) return null;
    return parsed.data;
  } catch (e) {
    console.error('getCache', e);
    return null;
  }
};
