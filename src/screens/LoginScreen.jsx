import { useState, useContext } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import AuthContext from '../providers/AuthContext';

export default function LoginScreen({ navigation }) {
  const { registeredUser, login } = useContext(AuthContext);

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [errors, setErrors] = useState({});

  function validate() {
    const next = {};
    if (!email.trim()) next.email = 'E-mail obrigatório';
    if (!senha.trim()) next.senha = 'Senha obrigatória';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleLogin() {

    if (!registeredUser) {
      console.log('Sem cadastro', 'Nenhum usuário cadastrado. Crie uma conta primeiro.');
      return;
    }

    if (!validate()) return;   

    if (email !== registeredUser.email || senha !== registeredUser.senha) {
      console.log('Credenciais inválidas', 'E-mail ou senha incorretos. Tente novamente.');
      return;
    }

    login('', registeredUser);
    navigation.navigate('Main', { screen: 'Perfil' });
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.header}>
        <Text style={styles.logo}>GitHub App</Text>
        <Text style={styles.subtitle}>Entre com sua conta</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>E-mail</Text>
        <TextInput
          style={[styles.input, errors.email && styles.inputError]}
          placeholder="seu@email.com"
          placeholderTextColor="#8a9099"
          value={email}
          onChangeText={t => { setEmail(t); setErrors(p => ({ ...p, email: null })); }}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        {errors.email && <Text style={styles.errorMsg}>{errors.email}</Text>}

        <Text style={styles.label}>Senha</Text>
        <TextInput
          style={[styles.input, errors.senha && styles.inputError]}
          placeholder="••••••••"
          placeholderTextColor="#8a9099"
          value={senha}
          onChangeText={t => { setSenha(t); setErrors(p => ({ ...p, senha: null })); }}
          secureTextEntry
        />
        {errors.senha && <Text style={styles.errorMsg}>{errors.senha}</Text>}

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Entrar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.linkContainer}
          onPress={() => navigation.navigate('Cadastro')}
        >
          <Text style={styles.linkText}>
            Não tem conta?{' '}
            <Text style={styles.linkBold}>Criar conta</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#24292e',
  },
  header: {
    backgroundColor: '#24292e',
    paddingVertical: 44,
    alignItems: 'center',
  },
  logo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: '#8b949e',
  },
  form: {
    flex: 1,
    padding: 24,
    paddingTop: 32,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#8b949e',
    backgroundColor: '#24292e',
    padding: 12,
    marginBottom: 4,
    borderRadius: 6,
    fontSize: 15,
    color: '#ffffff',
  },
  inputError: {
    borderColor: '#d73a49',
  },
  errorMsg: {
    color: '#d73a49',
    fontSize: 12,
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#2ea44f',
    padding: 14,
    borderRadius: 6,
    marginTop: 8,
  },
  buttonText: {
    color: '#ffffff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 15,
  },
  linkContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  linkText: {
    color: '#8b949e',
    fontSize: 14,
  },
  linkBold: {
    color: '#0366d6',
    fontWeight: 'bold',
  },
});