import { initializeApp, getApps } from "firebase/app";
import Constants from "expo-constants";

const firebaseConfig = {
  apiKey: "AIzaSyB-a83Zuv0dRt5atoLq4GGjBR3xjAEByKc",
  authDomain: "missaoreuse--web.firebaseapp.com",
  projectId: "missaoreuse--web",
  storageBucket: "missaoreuse--web.appspot.com",
  messagingSenderId: "584203740477",
  appId: "1:584203740477:web:78560433f42fd77d469154",
  measurementId: "G-QXKGKYB878"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApps()[0];

let analytics = null;
if (!Constants.appOwnership || Constants.appOwnership === 'standalone') {
  try {
    const { getAnalytics } = require("firebase/analytics");
    analytics = getAnalytics(app);
  } catch (e) {
    console.warn("Analytics não disponível:", e);
    analytics = null;
  }
}

export { app, analytics };