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
  ScrollView,
} from 'react-native';

import AuthContext from '../providers/AuthContext';

export default function RegisterScreen({ navigation }) {
  const { register } = useContext(AuthContext);

  const [nome,  setNome]  = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [errors, setErrors] = useState({});

  function validate() {
    const next = {};
    if (!nome.trim())     next.nome  = 'Nome obrigatório';
    if (!email.trim())    next.email = 'E-mail obrigatório';
    if (senha.length < 6) next.senha = 'Senha deve ter pelo menos 6 caracteres';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleRegister() {
    if (!validate()) return;

    register({ nome, email, senha });

    console.log(
      'Conta criada!',
      'Seu cadastro foi realizado com sucesso.'
    );

    navigation.navigate('Login')
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={styles.card}>
          <Text style={styles.title}>Criar Conta</Text>

          <Text style={styles.label}>Nome</Text>
          <TextInput
            style={[styles.input, errors.nome && styles.inputError]}
            placeholder="Seu nome completo"
            placeholderTextColor="#8a9099"
            value={nome}
            onChangeText={t => { setNome(t); setErrors(p => ({ ...p, nome: null })); }}
          />
          {errors.nome && <Text style={styles.errorMsg}>{errors.nome}</Text>}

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
            placeholder="Mínimo 6 caracteres"
            placeholderTextColor="#8a9099"
            value={senha}
            onChangeText={t => { setSenha(t); setErrors(p => ({ ...p, senha: null })); }}
            secureTextEntry
          />
          {errors.senha && <Text style={styles.errorMsg}>{errors.senha}</Text>}

          <TouchableOpacity style={styles.button} onPress={handleRegister}>
            <Text style={styles.buttonText}>Cadastrar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.linkContainer}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.linkText}>
              Já tem conta?{' '}
              <Text style={styles.linkBold}>Fazer login</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#24292eff',
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#24292e',
    borderRadius: 8,
    padding: 24,
    borderWidth: 1,
    borderColor: '#434a54ff',
    boxShadow: '0px 0px 16px rgba(0, 0, 0, 0.6)'
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 20,
    textAlign: 'center',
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
    marginTop: 16,
    alignItems: 'center',
  },
  linkText: {
    color: '#586069',
    fontSize: 14,
  },
  linkBold: {
    color: '#0366d6',
    fontWeight: 'bold',
  },
});