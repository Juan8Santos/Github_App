import {
  ScrollView,
  Text,
  StyleSheet,
  Linking,
  TouchableOpacity,
} from 'react-native';

export default function DetailsScreen({ route }) {
  const { repository } = route.params;

  function openRepository() {
    Linking.openURL(repository.html_url);
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.title}>
        {repository.name}
      </Text>

      <Text style={styles.description}>
        {repository.description || 'Sem descrição'}
      </Text>

      <Text style={styles.info}>
        ⭐ Stars: {repository.stargazers_count}
      </Text>

      <Text style={styles.info}>
        🍴 Forks: {repository.forks_count}
      </Text>

      <Text style={styles.info}>
        👀 Watchers: {repository.watchers_count}
      </Text>

      <Text style={styles.info}>
        📝 Linguagem: {repository.language || 'Não informada'}
      </Text>

      <Text style={styles.info}>
        🔓 Visibilidade: {repository.visibility}
      </Text>

      <Text style={styles.info}>
        📅 Criado em:
        {' '}
        {new Date(repository.created_at).toLocaleDateString()}
      </Text>

      <Text style={styles.info}>
        🔄 Atualizado em:
        {' '}
        {new Date(repository.updated_at).toLocaleDateString()}
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={openRepository}
      >
        <Text style={styles.buttonText}>
          Abrir no GitHub
        </Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  description: {
    marginBottom: 20,
    fontSize: 16,
  },

  info: {
    fontSize: 16,
    marginBottom: 10,
  },

  button: {
    marginTop: 20,
    backgroundColor: '#24292e',
    padding: 15,
    borderRadius: 8,
  },

  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});