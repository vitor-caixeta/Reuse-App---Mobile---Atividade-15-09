import React, {useState} from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { login, register } from '../services/auth';

export default function LoginScreen({navigation}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState('login'); // or 'register'

  const handle = async () => {
    if (!email || !password) return Alert.alert('Preencha email e senha');
    const fn = mode === 'login' ? login : register;
    const res = await fn(email, password);
    if (res && res.token) {
      navigation.replace('Home');
    } else {
      Alert.alert('Erro', 'Não foi possível autenticar. Verifique as credenciais.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.brand}>ReUse!</Text>
      <TextInput placeholder='E-mail' value={email} onChangeText={setEmail} style={styles.input} keyboardType='email-address' autoCapitalize='none' />
      <TextInput placeholder='Senha' value={password} onChangeText={setPassword} style={styles.input} secureTextEntry />

      <TouchableOpacity style={styles.button} onPress={handle}>
        <Text style={styles.buttonText}>{mode === 'login' ? 'Entrar' : 'Registrar'}</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setMode(mode === 'login' ? 'register' : 'login')} style={{marginTop:12}}>
        <Text style={{color:'#2f855a'}}>{mode === 'login' ? 'Criar nova conta' : 'Já tenho conta (Entrar)'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', alignItems:'center', padding:20 },
  brand: { fontSize:32, fontWeight:'800', marginBottom:20 },
  input: { width:'100%', padding:12, borderWidth:1, borderColor:'#ddd', borderRadius:8, marginBottom:12 },
  button: { backgroundColor:'#2f855a', padding:14, borderRadius:8, width:'100%', alignItems:'center' },
  buttonText: { color:'#fff', fontWeight:'700' }
});
