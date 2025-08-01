import PostItImage from '@/assets/images/post-it.png';
import { useRouter } from 'expo-router';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const HomeScreen = () => {
  const router = useRouter();

  return (
    // Like a container similar to a div in html
    <View style={styles.container}>
      <Image source={PostItImage} style={styles.postItImage} />
      {/* Text is a component that displays text like p tag in html */}
      <Text style={styles.title}>Welcome to NoteIt!</Text>
      <Text style={styles.subtitle}>Capture your thoughts, ideas, and to-dos with ease.</Text>

      {/* Essentially creates a button, can also use Pressable */}
      <TouchableOpacity style={styles.button} onPress={() => router.push('/notes')}>
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  postItImage: {
    width: 140,
    height: 140,
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
  },
  button: {
    backgroundColor: '#003366',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 24,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
});

// Similar to next.js, has to be the default export
export default HomeScreen;
