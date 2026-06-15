import { useState, useContext } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import AuthContext from '../providers/AuthContext';

export default function TokenScreen({ navigation }) {
  const { token: currentToken, updateToken } = useContext(AuthContext);

  const [token, setToken] = useState(currentToken || '');

  function handleSave() {
    if (!token.trim()) {
      console.log('Campo obrigatório', 'Informe seu Personal Access Token do GitHub.');
      return;
    }

    updateToken(token.trim());

    console.log(
      'Token salvo!',
      'Seu token do GitHub foi atualizado com sucesso.',
    );

    navigation.navigate('Usuário')
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Token GitHub</Text>
        <Text style={styles.description}>
          Informe seu Personal Access Token para acessar suas informações do GitHub.
          Você pode atualizar este token a qualquer momento por aqui.
        </Text>

        <Text style={styles.label}>Personal Access Token</Text>
        <TextInput
          style={styles.input}
          placeholder="xxxxxxxxxxxxxxxxxxxx"
          placeholderTextColor="#8a9099"
          value={token}
          onChangeText={setToken}
          secureTextEntry
          autoCapitalize="none"
          autoCorrect={false}
        />

        <TouchableOpacity style={styles.button} onPress={handleSave}>
          <Text style={styles.buttonText}>Salvar Token</Text>
        </TouchableOpacity>

        <View style={styles.hint}>
          <Text style={styles.hintTitle}>Como obter seu token?</Text>
          <Text style={styles.hintText}>
            GitHub → Settings → Developer Settings → Personal Access Tokens → Tokens (classic) → Generate new token
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#24292e',
    padding: 20,
    justifyContent: 'center',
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
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#8b949e',
    lineHeight: 20,
    marginBottom: 24,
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
    borderRadius: 6,
    fontSize: 15,
    color: '#ffffff',
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#2ea44f',
    padding: 14,
    borderRadius: 6,
  },
  buttonText: {
    color: '#ffffff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 15,
  },
  hint: {
    marginTop: 20,
    padding: 14,
    backgroundColor: '#4c8ed029',
    borderRadius: 6,
    borderLeftWidth: 3,
    borderLeftColor: '#0366d6',
  },
  hintTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#0366d6',
    marginBottom: 4,
  },
  hintText: {
    fontSize: 12,
    color: '#0366d6',
    lineHeight: 18,
  },
});