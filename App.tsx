import { StatusBar } from 'react-native';
import React from 'react';
import Navigation from './src/Components/Navigation';
import { AuthProvider } from './src/Context/AuthContext';
import { library } from '@fortawesome/fontawesome-svg-core';
import { faFontAwesome, faTwitter } from '@fortawesome/free-brands-svg-icons';
import { faHatCowboy, fas } from '@fortawesome/free-solid-svg-icons';
import { Colors } from './src/Theme/theme';

library.add(fas, faTwitter, faFontAwesome, faHatCowboy);

const App = () => {
  return (
    <AuthProvider>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />
      <Navigation />
    </AuthProvider>
  );
};

export default App;
