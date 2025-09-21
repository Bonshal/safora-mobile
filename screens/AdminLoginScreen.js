
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { ArrowLeft, Shield } from 'lucide-react-native';
import { styled } from 'nativewind';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTextInput = styled(TextInput);
const StyledTouchableOpacity = styled(TouchableOpacity);

export function AdminLoginScreen({ navigation }) {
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
          <StyledView className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
            <Shield className="h-6 w-6 text-white" />
          </StyledView>
          <StyledText className="text-xl font-semibold text-gray-900">Safora Admin</StyledText>
        </StyledView>
      </StyledView>

      <StyledView className="px-6 py-8">
        {/* Title */}
        <StyledView className="items-center mb-8">
          <StyledView className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center mx-auto mb-4">
            <Shield className="h-10 w-10 text-blue-600" />
          </StyledView>
          <StyledText className="text-2xl font-bold text-gray-900 mb-2 text-center">
            Admin Access
          </StyledText>
          <StyledText className="text-gray-600 text-center">
            Secure login for system Administrators
          </StyledText>
        </StyledView>

        {/* Login Form */}
        <StyledView className="p-6 mb-6 bg-gray-50 rounded-2xl">
          <StyledView className="space-y-4">
            <StyledView>
              <StyledText className="block text-sm font-medium text-gray-700 mb-2">
                ADMIN ID
              </StyledText>
              <StyledTextInput
                value={email}
                onChangeText={setEmail}
                placeholder="admin@safora.com"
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
                placeholder="Enter secure password"
                secureTextEntry
                className="w-full bg-white border border-gray-200 rounded-xl h-12 px-4"
              />
            </StyledView>

            <StyledView className="text-right">
              <StyledText className="text-sm text-blue-600">
                Forgot Credentials
              </StyledText>
            </StyledView>

            <StyledTouchableOpacity
              onPress={handleSubmit}
              className="w-full bg-blue-600 py-3 rounded-xl h-12 items-center justify-center"
            >
              <StyledText className="text-white font-bold">Admin Sign In</StyledText>
            </StyledTouchableOpacity>
          </StyledView>
        </StyledView>

        {/* Security Notice */}
        <StyledView className="p-4 bg-amber-50 border border-amber-200 rounded-xl mb-8 flex-row items-start gap-3">
            <StyledView className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Shield className="h-4 w-4 text-amber-600" />
            </StyledView>
            <StyledView className="flex-1">
              <StyledText className="text-sm font-medium text-amber-800">Security Notice</StyledText>
              <StyledText className="text-xs text-amber-700 mt-1">
                Admin access is monitored and logged. Ensure secure network connection.
              </StyledText>
            </StyledView>
        </StyledView>

        {/* Support */}
        <StyledView className="items-center">
          <StyledText className="text-sm text-gray-500">
            Need help? <StyledText className="text-gray-900 font-medium">Contact IT Support</StyledText>
          </StyledText>
        </StyledView>
      </StyledView>
    </StyledView>
  );
}
