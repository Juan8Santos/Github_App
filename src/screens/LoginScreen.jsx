import { useState, useContext } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';

import AuthContext from '../providers/AuthContext';
import colors from '../theme/colors';
import { Ionicons } from '@expo/vector-icons';

export default function LoginScreen({ navigation }) {
  const { registeredUser, login } = useContext(AuthContext);

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [errors, setErrors] = useState({});
  const [loginError, setLoginError] = useState('');

  function validate() {
    const mistakes = {};
    let valid = true;

    if (!email.trim()) {
      mistakes.email = 'E-mail obrigatório';
      valid = false;
    }

    if (!senha.trim()) {
      mistakes.senha = 'Senha obrigatória';
      valid = false;
    }

    setErrors(mistakes);

    return valid;
  }

  function handleLogin() {
    setLoginError('');

    if (!registeredUser) {
      setLoginError('Nenhum usuário cadastrado. Crie uma conta primeiro.');
      return;
    }

    if (!validate()) {
      return;
    }

    if (
      email !== registeredUser.email ||
      senha !== registeredUser.senha
    ) {
      setLoginError('E-mail ou senha incorretos.');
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
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={styles.logo}><Ionicons name="logo-github" size={78} color="#ffffffff" style={styles.buttonIcon} /></Text>
          <Text style={styles.subtitle}>Entre com sua conta</Text>
        </View>
        <View style={styles.form}>
          <Text style={styles.label}>E-mail</Text>
          <TextInput
            style={[styles.input, errors.email && styles.inputError]}
            placeholder="seu@email.com"
            placeholderTextColor={colors.textSec}
            value={email}
            onChangeText={text => {
              setEmail(text);
              setErrors(previ => ({ ...previ, email: null }));
            }}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          {errors.email && (
            <Text style={styles.errorMsg}>{errors.email}</Text>
          )}
          <Text style={styles.label}>Senha</Text>
          <TextInput
            style={[styles.input, errors.senha && styles.inputError]}
            placeholder="********"
            placeholderTextColor={colors.textSec}
            value={senha}
            onChangeText={text => {
              setSenha(text);
              setErrors(previ => ({ ...previ, senha: null }));
            }}
            secureTextEntry
          />
          {errors.senha && (
            <Text style={styles.errorMsg}>{errors.senha}</Text>
          )}
          <TouchableOpacity
            style={styles.button}
            onPress={handleLogin}
          >
            <Text style={styles.buttonText}>Entrar</Text>
          </TouchableOpacity>
          {loginError ? (
            <Text style={styles.loginError}>
              {loginError}
            </Text>
          ) : null}
          <TouchableOpacity
            style={styles.linkContainer}
            onPress={() => navigation.navigate('Cadastro')}
          >
            <Text style={styles.linkText}>
              Não tem conta? {''}
              <Text style={styles.linkBold}>Criar conta</Text>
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
    backgroundColor: colors.bg,
  },

  scrollContainer: {
    flexGrow: 1,
  },

  header: {
    backgroundColor: colors.bg,
    paddingVertical: 44,
    alignItems: 'center',
  },

  logo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.textPri,
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 16,
    color: colors.textSec,
  },

  form: {
    flex: 1,
    padding: 24,
    paddingTop: 32,
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPri,
    marginBottom: 6,
  },

  input: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.bg,
    padding: 12,
    marginBottom: 4,
    borderRadius: 6,
    fontSize: 15,
    color: colors.textPri,
  },

  inputError: {
    borderColor: colors.red,
  },

  errorMsg: {
    color: colors.red,
    fontSize: 12,
    marginBottom: 12,
  },

  button: {
    backgroundColor: colors.green,
    padding: 14,
    borderRadius: 6,
    marginTop: 8,
  },

  buttonText: {
    color: colors.textPri,
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 15,
  },

  loginError: {
    color: colors.red,
    textAlign: 'center',
    marginTop: 12,
    fontSize: 14,
    fontWeight: '500',
  },

  linkContainer: {
    marginTop: 20,
    alignItems: 'center',
  },

  linkText: {
    color: colors.textSec,
    fontSize: 14,
  },

  linkBold: {
    color: colors.blue,
    fontWeight: 'bold',
  },
});