import { StatusBar } from 'expo-status-bar';
import Navigation from './components/Navigation';
import { StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';

export default function App() {
  return (
    <View style={{ flex: 1 }}>
      <StatusBar style="auto" />
        <NavigationContainer>
          <Navigation />
        </NavigationContainer>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '',
  },
});
