
import { router } from 'expo-router';
import { AlertTriangle, MapPin, Shield, Users } from 'lucide-react-native';

import { Text, TouchableOpacity, View } from 'react-native';





export function WelcomeScreen() {
  return (
    <View className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center justify-between p-6">
        <View className="flex-row items-center gap-3">
          <View className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center">
            <Shield className="h-6 w-6 text-white" />
          </View>
          <Text className="text-xl font-semibold text-gray-900">Safora</Text>
        </View>
      </View>

      <View className="px-6 py-8">
        {/* Title */}
        <View className="text-center mb-12">
          <Text className="text-3xl font-bold text-gray-900 mb-3 text-center">
            Choose Your Role
          </Text>
          <Text className="text-lg text-gray-600 text-center">
            Select how you'd like to use Safora
          </Text>
        </View>

        {/* User Type Selection */}
        <View className="space-y-4 max-w-md mx-auto">
          {/* Tourist Option */}
          <TouchableOpacity
            className="p-6 border border-gray-200 rounded-2xl bg-white"
            onPress={() => router.push('/TouristLoginScreen')}
          >
            <View className="flex-row items-center gap-4">
              <View className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center">
                <Users className="h-8 w-8 text-teal-600" />
              </View>
              <View className="flex-1">
                <Text className="text-xl font-semibold text-gray-900 mb-1">Tourist</Text>
                <Text className="text-gray-600 text-sm">
                  Get safety alerts and travel guidance
                </Text>
              </View>
            </View>
          </TouchableOpacity>

          {/* Admin Option */}
          <TouchableOpacity
            className="p-6 border border-gray-200 rounded-2xl bg-white"
            onPress={() => router.push('/AdminLoginScreen')}
          >
            <View className="flex-row items-center gap-4">
              <View className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center">
                <Shield className="h-8 w-8 text-blue-600" />
              </View>
              <View className="flex-1">
                <Text className="text-xl font-semibold text-gray-900 mb-1">Admin</Text>
                <Text className="text-gray-600 text-sm">
                  Manage alerts and system operations
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>

        {/* Features Preview */}
        <View className="mt-16 text-center">
          <Text className="text-lg font-semibold text-gray-900 mb-6 text-center">What you'll get</Text>
          <View className="flex-row justify-around max-w-sm mx-auto">
            <View className="items-center">
              <View className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center mx-auto mb-2">
                <AlertTriangle className="h-6 w-6 text-red-600" />
              </View>
              <Text className="text-sm text-gray-600">Safety Alerts</Text>
            </View>
            
            <View className="items-center">
              <View className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-2">
                <MapPin className="h-6 w-6 text-blue-600" />
              </View>
              <Text className="text-sm text-gray-600">Smart Routes</Text>
            </View>
            
            <View className="items-center">
              <View className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Shield className="h-6 w-6 text-green-600" />
              </View>
              <Text className="text-sm text-gray-600">Emergency Aid</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

export default WelcomeScreen;
