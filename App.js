import React, { useState } from 'react';
import { SafeAreaView } from 'react-native';
import LoginScreen from './src/screens/LoginScreen';
import SignupScreen from './src/screens/SignupScreen';
import TodoListScreen from './src/screens/TodoListScreen';

export default function App() {
  const [screen, setScreen] = useState('Login'); // 'Login' | 'Signup' | 'TodoList'

  return (
    <SafeAreaView style={{ flex: 1 }}>
      {screen === 'Login' && (
        <LoginScreen
          onLogin={() => setScreen('TodoList')}
          goToSignup={() => setScreen('Signup')}
        />
      )}

      {screen === 'Signup' && (
        <SignupScreen
          onSignup={(email, password) => {
            // here you could save user credentials in memory
            setScreen('Login'); // after signup go back to login
          }}
          goToLogin={() => setScreen('Login')}
        />
      )}

      {screen === 'TodoList' && (
        <TodoListScreen onLogout={() => setScreen('Login')} />
      )}
    </SafeAreaView>
  );
}
