import axios from 'axios';
import { OPENWEATHER_API_KEY } from '../config/env';

// 🔹 Busca clima
export const fetchWeather = async (city) => {
  try {
    if (!OPENWEATHER_API_KEY) return null;

    const res = await axios.get('https://api.openweathermap.org/data/2.5/weather', {
      params: {
        q: city,
        appid: OPENWEATHER_API_KEY,
        units: 'metric',
        lang: 'pt_br'
      }
    });

    return res.data;
  } catch (e) {
    console.error('fetchWeather', e);
    return null;
  }
};

export const fetchCollectionPoints = async (lat, lon, radius = 3000) => {
  try {
    const query = `
      [out:json][timeout:25];
      (
        node(around:${radius},${lat},${lon})[recycling];
        node(around:${radius},${lat},${lon})[amenity=recycling];
        way(around:${radius},${lat},${lon})[recycling];
        way(around:${radius},${lat},${lon})[amenity=recycling];
      );
      out center;
    `;
    const url = 'https://overpass-api.de/api/interpreter';
    const res = await axios.post(url, query, { headers: { 'Content-Type': 'text/plain' } });
    const elements = res.data.elements || [];

    const items = elements.map(el => {
      const name = (el.tags && (el.tags.name || el.tags['recycling:type'] || el.tags.operator)) || 'Ponto de Reciclagem';
      const latC = el.lat || (el.center && el.center.lat);
      const lonC = el.lon || (el.center && el.center.lon);
      return { name, lat: latC, lon: lonC, tags: el.tags || {} };
    }).filter(i => i.lat && i.lon);

    return items;
  } catch (e) {
    console.error('fetchCollectionPoints', e);
    return [];
  }
};
