import { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

import AuthContext from '../providers/AuthContext';
import colors from '../theme/colors';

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

    navigation.navigate('Usuário');
  }

  return (
    <ScrollView 
      style={styles.container} 
      contentContainerStyle={styles.scrollContainer}
      keyboardShouldPersistTaps="handled"
    >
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
          placeholderTextColor={colors.textSec}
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
            GitHub {'>'} Settings {'>'} Developer Settings {'>'} Personal Access Tokens {'>'} Tokens (classic) {'>'} Generate new token
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },

  scrollContainer: {
    flexGrow: 1,
    padding: 20,
    justifyContent: 'center',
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
    marginBottom: 8,
  },

  description: {
    fontSize: 14,
    color: colors.textSec,
    lineHeight: 20,
    marginBottom: 24,
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPri,
    marginBottom: 6,
  },

  input: {
    borderWidth: 1,
    borderColor: colors.textSec,
    backgroundColor: colors.bg,
    padding: 12,
    borderRadius: 6,
    fontSize: 15,
    color: colors.textPri,
    marginBottom: 16,
  },

  button: {
    backgroundColor: colors.green,
    padding: 14,
    borderRadius: 6,
  },

  buttonText: {
    color: colors.textPri,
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
    borderLeftColor: colors.blue,
  },

  hintTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: colors.blue,
    marginBottom: 4,
  },

  hintText: {
    fontSize: 12,
    color: colors.blue,
    lineHeight: 18,
  },
});