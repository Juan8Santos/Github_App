import { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';

import AuthContext from '../providers/AuthContext';
import colors from '../theme/colors';

export default function RegisterScreen({ navigation }) {
  const { register } = useContext(AuthContext);

  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [errors, setErrors] = useState({});

  function validate() {
    const mistake = {};
    let valid = true;

    if ( !nome.trim() ) {
      mistake.nome = 'Nome obrigatório';
      valid = false;
    } 

    if ( !email.trim() ) {
      mistake.email = 'E-mail obrigatório';
      valid = false;
    }

    if ( senha.length < 6 ) {
      mistake.senha = 'Senha deve ter pelo menos 6 caracteres';
      valid = false;
    }

    if ( !confirmarSenha.trim() ) {
      mistake.confirmarSenha = 'Confirme sua senha';
      valid = false;
    }

    if ( senha !== confirmarSenha ) {
      mistake.confirmarSenha = 'As senhas não coincidem';
      valid = false;
    }

    setErrors(mistake);

    return valid;
  }

  function handleRegister() {
    if (!validate()) return;

    register({ nome, email, senha });

    navigation.navigate('Login');
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.card}>
          <Text style={styles.title}>Criar Conta</Text>
          <Text style={styles.label}>Nome</Text>
          <TextInput
            style={[styles.input, errors.nome && styles.inputError]}
            placeholder="Seu nome completo"
            placeholderTextColor={colors.textSec}
            value={nome}
            onChangeText={text => {
              setNome(text);
              setErrors(previ => ({ ...previ, nome: null }));
            }}
          />
          {errors.nome && (
            <Text style={styles.errorMsg}>{errors.nome}</Text>
          )}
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
            placeholder="Mínimo 6 caracteres"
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
          <Text style={styles.label}>Confirmar Senha</Text>
          <TextInput
            style={[
              styles.input,
              errors.confirmarSenha && styles.inputError,
            ]}
            placeholder="Digite a senha novamente"
            placeholderTextColor={colors.textSec}
            value={confirmarSenha}
            onChangeText={text => {
              setConfirmarSenha(text);
              setErrors(previ => ({
                ...previ,
                confirmarSenha: null,
              }));
            }}
            secureTextEntry
          />
          {errors.confirmarSenha && (
            <Text style={styles.errorMsg}>
              {errors.confirmarSenha}
            </Text>
          )}
          <TouchableOpacity
            style={styles.button}
            onPress={handleRegister}
          >
            <Text style={styles.buttonText}>Cadastrar</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.linkContainer}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.linkText}>
              Já tem conta? {''}
              <Text style={styles.linkBold}>Tente login</Text>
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

  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },

  card: {
    backgroundColor: colors.bg,
    borderRadius: 8,
    padding: 24,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: 'rgba(0, 0, 0, 0.6)',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 16,
    elevation: 3,
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.textPri,
    marginBottom: 20,
    textAlign: 'center',
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPri,
    marginBottom: 6,
    marginTop: 6,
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
    marginTop: 18,
  },

  buttonText: {
    color: colors.textPri,
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 15,
  },

  linkContainer: {
    marginTop: 16,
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