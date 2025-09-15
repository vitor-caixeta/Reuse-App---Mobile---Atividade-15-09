import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { logout, getCurrentUser } from '../services/auth';
import { useEffect, useState } from 'react';

export default function ProfileScreen({navigation}) {
  const [user, setUser] = useState(null);
  useEffect(() => {
    (async()=>{
      const u = await getCurrentUser();
      setUser(u);
    })();
  }, []);

  const doLogout = async () => {
    await logout();
    navigation.replace('Login');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perfil</Text>
      <Text>{user ? (user.email || JSON.stringify(user)) : 'Sem usuário'}</Text>
      <TouchableOpacity style={styles.btn} onPress={doLogout}><Text style={{color:'#fff'}}>Sair</Text></TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: { fontSize:22, fontWeight:'700' },
  btn: { marginTop:20, backgroundColor:'#c53030', padding: 12, borderRadius:8, alignItems:'center', width: '30%' }
});
