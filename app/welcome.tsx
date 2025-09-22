import { Link } from 'expo-router';
import { MapPin, Shield, Users } from 'lucide-react-native';
import { Text, TouchableOpacity, View } from 'react-native';

export default function WelcomeScreen() {
  return (
    <View className="flex-1 bg-emerald-50">
      <View className="flex-1 justify-center items-center p-6">
        {/* Logo/Brand */}
        <View className="items-center mb-12">
          <View className="w-24 h-24 bg-emerald-600 rounded-full items-center justify-center mb-4">
            <Shield className="h-12 w-12 text-white" />
          </View>
          <Text className="text-3xl font-bold text-emerald-900">SAFORA</Text>
          <Text className="text-emerald-700 text-center mt-2">
            Your Safe Travel Companion
          </Text>
        </View>

        {/* Features */}
        <View className="w-full mb-12">
          <View className="flex-row items-center gap-3 mb-4">
            <MapPin className="h-5 w-5 text-emerald-600" />
            <Text className="text-gray-700">Real-time location tracking</Text>
          </View>
          <View className="flex-row items-center gap-3 mb-4">
            <Shield className="h-5 w-5 text-emerald-600" />
            <Text className="text-gray-700">Safety alerts and updates</Text>
          </View>
          <View className="flex-row items-center gap-3">
            <Users className="h-5 w-5 text-emerald-600" />
            <Text className="text-gray-700">Emergency contact system</Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View className="w-full gap-4">
          <Link href="/TouristLoginScreen" asChild>
            <TouchableOpacity className="bg-emerald-600 rounded-xl py-4 px-6">
              <Text className="text-white text-center font-semibold text-lg">
                Tourist Login
              </Text>
            </TouchableOpacity>
          </Link>

          <Link href="/TouristRegistrationScreen" asChild>
            <TouchableOpacity className="bg-white border-2 border-emerald-600 rounded-xl py-4 px-6">
              <Text className="text-emerald-600 text-center font-semibold text-lg">
                Register as Tourist
              </Text>
            </TouchableOpacity>
          </Link>

          <Link href="/AdminLoginScreen" asChild>
            <TouchableOpacity className="bg-gray-100 rounded-xl py-3 px-6 mt-4">
              <Text className="text-gray-600 text-center font-medium">
                Admin Access
              </Text>
            </TouchableOpacity>
          </Link>
        </View>
      </View>
    </View>
  );
}