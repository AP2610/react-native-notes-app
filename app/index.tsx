import { StyleSheet, Text, View } from 'react-native';

export default function Index() {
  return (
    // Like a container similar to a div in html
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {/* Text is a component that displays text like p tag in html */}
      <Text>Edit app/index.tsx to edit this screen.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
