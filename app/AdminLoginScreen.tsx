
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { ArrowLeft, Shield } from 'lucide-react-native';







export function AdminLoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = () => {
    // Handle login logic here
  };

  return (
    <View className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center gap-4 p-6">
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          className="p-2 -ml-2"
        >
          <ArrowLeft className="h-5 w-5 text-gray-900" />
        </TouchableOpacity>
        <View className="flex-row items-center gap-3">
          <View className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
            <Shield className="h-6 w-6 text-white" />
          </View>
          <Text className="text-xl font-semibold text-gray-900">Safora Admin</Text>
        </View>
      </View>

      <View className="px-6 py-8">
        {/* Title */}
        <View className="items-center mb-8">
          <View className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center mx-auto mb-4">
            <Shield className="h-10 w-10 text-blue-600" />
          </View>
          <Text className="text-2xl font-bold text-gray-900 mb-2 text-center">
            Admin Access
          </Text>
          <Text className="text-gray-600 text-center">
            Secure login for system Administrators
          </Text>
        </View>

        {/* Login Form */}
        <View className="p-6 mb-6 bg-gray-50 rounded-2xl">
          <View className="space-y-4">
            <View>
              <Text className="block text-sm font-medium text-gray-700 mb-2">
                ADMIN ID
              </Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="admin@safora.com"
                keyboardType="email-address"
                autoCapitalize="none"
                className="w-full bg-white border border-gray-200 rounded-xl h-12 px-4"
              />
            </View>
            
            <View>
              <Text className="block text-sm font-medium text-gray-700 mb-2">
                PASSWORD
              </Text>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Enter secure password"
                secureTextEntry
                className="w-full bg-white border border-gray-200 rounded-xl h-12 px-4"
              />
            </View>

            <View className="text-right">
              <Text className="text-sm text-blue-600">
                Forgot Credentials
              </Text>
            </View>

            <TouchableOpacity
              onPress={handleSubmit}
              className="w-full bg-blue-600 py-3 rounded-xl h-12 items-center justify-center"
            >
              <Text className="text-white font-bold">Admin Sign In</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Security Notice */}
        <View className="p-4 bg-amber-50 border border-amber-200 rounded-xl mb-8 flex-row items-start gap-3">
            <View className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Shield className="h-4 w-4 text-amber-600" />
            </View>
            <View className="flex-1">
              <Text className="text-sm font-medium text-amber-800">Security Notice</Text>
              <Text className="text-xs text-amber-700 mt-1">
                Admin access is monitored and logged. Ensure secure network connection.
              </Text>
            </View>
        </View>

        {/* Support */}
        <View className="items-center">
          <Text className="text-sm text-gray-500">
            Need help? <Text className="text-gray-900 font-medium">Contact IT Support</Text>
          </Text>
        </View>
      </View>
    </View>
  );
}
