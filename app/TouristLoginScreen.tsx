
import { useRouter } from 'expo-router';
import { Shield, Users } from 'lucide-react-native';
import React, { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function TouristLoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleSubmit = () => {
    // Handle login logic here
    // On successful login, navigate to main app
    router.replace('/(tabs)');
  };

  const handleGoBack = () => {
    router.back();
  };

  return (
    <View className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center gap-4 p-6">
        {/* <TouchableOpacity
          onPress={handleGoBack}
          className="p-2 -ml-2"
        >
          <ArrowLeft className="h-5 w-5 text-gray-900" />
        </TouchableOpacity> */}
        <View className="flex-row items-center gap-3">
          <View className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center">
            <Shield className="h-6 w-6 text-white" />
          </View>
          <Text className="text-xl font-semibold text-gray-900">Safora</Text>
        </View>
      </View>

      <View className="px-6 py-8">
        {/* Title */}
        <View className="items-center mb-8">
          <View className="w-20 h-20 bg-teal-50 rounded-3xl flex items-center justify-center mx-auto mb-4">
            <Users className="h-10 w-10 text-teal-600" />
          </View>
          <Text className="text-2xl font-bold text-gray-900 mb-2 text-center">
            Sign in to your Account
          </Text>
          <Text className="text-gray-600 text-center">
            Enter your Tourist ID and password to log in to your account
          </Text>
        </View>

        {/* Login Form */}
        <View className="p-6 mb-6 bg-gray-50 rounded-2xl">
          <View className="space-y-4">
            <View className='mb-3'>
              <Text className="block ml-2 text-sm font-medium text-gray-700 mb-2">
                TOURIST ID
              </Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="name@gmail.com"
                keyboardType="email-address"
                autoCapitalize="none"
                className="w-full bg-white border border-gray-200 rounded-xl h-12 px-4"
              />
            </View>
            
            <View className='mb-3'>
              <Text className="block ml-2 text-sm font-medium text-gray-700 mb-2">
                PASSWORD
              </Text>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Enter your password"
                secureTextEntry
                className="w-full bg-white border border-gray-200 rounded-xl h-12 px-4"
              />
            </View>

            <View className="text-right mb-3">
              <Text className="text-sm text-teal-600">
                Forgot Password?
              </Text>
            </View>

            <TouchableOpacity
              onPress={handleSubmit}
              className="w-full bg-gray-900 py-3 rounded-xl h-12 items-center justify-center"
            >
              <Text className="text-white font-bold">Log In</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Sign Up Link */}
        <View className="items-center">
          <TouchableOpacity onPress={() => router.push('/TouristRegistrationScreen')}>
            <Text className="text-sm text-gray-500">
              Don't have an account? <Text className="text-teal-600 font-medium">Register for Tourist ID</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
