import { Stack } from 'expo-router';

const RootLayout = () => {
  // Stack is a component that allows you to navigate between screens, its like a layer of screens
  // Stack is used for multiple screen apps.
  // For a single screen app, you can use <Slot />
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: '#f4511e',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        contentStyle: {
          padding: 16,
          backgroundColor: '#fff',
        },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Home' }} />
      <Stack.Screen name="notes" options={{ headerTitle: 'Notes' }} />
    </Stack>
  );
};

export default RootLayout;
