
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { ArrowLeft, Users, Shield } from 'lucide-react-native';
import { styled } from 'nativewind';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTextInput = styled(TextInput);
const StyledTouchableOpacity = styled(TouchableOpacity);

export function TouristLoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = () => {
    // Handle login logic here
  };

  return (
    <StyledView className="flex-1 bg-white">
      {/* Header */}
      <StyledView className="flex-row items-center gap-4 p-6">
        <StyledTouchableOpacity
          onPress={() => navigation.goBack()}
          className="p-2 -ml-2"
        >
          <ArrowLeft className="h-5 w-5 text-gray-900" />
        </StyledTouchableOpacity>
        <StyledView className="flex-row items-center gap-3">
          <StyledView className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center">
            <Shield className="h-6 w-6 text-white" />
          </StyledView>
          <StyledText className="text-xl font-semibold text-gray-900">Safora</StyledText>
        </StyledView>
      </StyledView>

      <StyledView className="px-6 py-8">
        {/* Title */}
        <StyledView className="items-center mb-8">
          <StyledView className="w-20 h-20 bg-teal-50 rounded-3xl flex items-center justify-center mx-auto mb-4">
            <Users className="h-10 w-10 text-teal-600" />
          </StyledView>
          <StyledText className="text-2xl font-bold text-gray-900 mb-2 text-center">
            Sign in to your Account
          </StyledText>
          <StyledText className="text-gray-600 text-center">
            Enter your Tourist ID and password to log in to your account
          </StyledText>
        </StyledView>

        {/* Login Form */}
        <StyledView className="p-6 mb-6 bg-gray-50 rounded-2xl">
          <StyledView className="space-y-4">
            <StyledView>
              <StyledText className="block text-sm font-medium text-gray-700 mb-2">
                TOURIST ID
              </StyledText>
              <StyledTextInput
                value={email}
                onChangeText={setEmail}
                placeholder="name@gmail.com"
                keyboardType="email-address"
                autoCapitalize="none"
                className="w-full bg-white border border-gray-200 rounded-xl h-12 px-4"
              />
            </StyledView>
            
            <StyledView>
              <StyledText className="block text-sm font-medium text-gray-700 mb-2">
                PASSWORD
              </StyledText>
              <StyledTextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Enter your password"
                secureTextEntry
                className="w-full bg-white border border-gray-200 rounded-xl h-12 px-4"
              />
            </StyledView>

            <StyledView className="text-right">
              <StyledText className="text-sm text-teal-600">
                Forgot Password?
              </StyledText>
            </StyledView>

            <StyledTouchableOpacity
              onPress={handleSubmit}
              className="w-full bg-gray-900 py-3 rounded-xl h-12 items-center justify-center"
            >
              <StyledText className="text-white font-bold">Log In</StyledText>
            </StyledTouchableOpacity>
          </StyledView>
        </StyledView>

        {/* Sign Up Link */}
        <StyledView className="items-center">
          <StyledTouchableOpacity onPress={() => navigation.navigate('TouristRegistration')}>
            <StyledText className="text-sm text-gray-500">
              Don't have an account? <StyledText className="text-teal-600 font-medium">Register for Tourist ID</StyledText>
            </StyledText>
          </StyledTouchableOpacity>
        </StyledView>
      </StyledView>
    </StyledView>
  );
}
