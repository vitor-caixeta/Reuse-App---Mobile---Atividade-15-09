import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import app from "../config/firebaseConfig";

const auth = app ? getAuth(app) : null;

export const register = async (email, password) => {
  try {
    if (!auth) {
      // mock register
      const mockUser = { uid: 'mock-uid', email };
      await AsyncStorage.setItem('userToken', 'mock-token');
      await AsyncStorage.setItem('userInfo', JSON.stringify(mockUser));
      return { user: mockUser, token: 'mock-token' };
    }
    const userCred = await createUserWithEmailAndPassword(auth, email, password);
    const token = await userCred.user.getIdToken();
    await AsyncStorage.setItem('userToken', token);
    await AsyncStorage.setItem('userInfo', JSON.stringify({ uid: userCred.user.uid, email }));
    return { user: userCred.user, token };
  } catch (e) {
    console.error('register error', e.code, e.message);
    return null;
  }
};

export const login = async (email, password) => {
  try {
    if (!auth) {
      // mock login
      const mockUser = { uid: 'mock-uid', email };
      await AsyncStorage.setItem('userToken', 'mock-token');
      await AsyncStorage.setItem('userInfo', JSON.stringify(mockUser));
      return { user: mockUser, token: 'mock-token' };
    }
    const userCred = await signInWithEmailAndPassword(auth, email, password);
    const token = await userCred.user.getIdToken();
    await AsyncStorage.setItem('userToken', token);
    await AsyncStorage.setItem('userInfo', JSON.stringify({ uid: userCred.user.uid, email }));
    return { user: userCred.user, token };
  } catch (e) {
    console.error('login error', e.code, e.message);
    return null;
  }
};

export const logout = async () => {
  try {
    if (auth) await auth.signOut();
    await AsyncStorage.removeItem('userToken');
    await AsyncStorage.removeItem('userInfo');
  } catch (e) {
    console.error('logout error', e);
  }
};

export const getCurrentUser = async () => {
  try {
    const raw = await AsyncStorage.getItem('userInfo');
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
};