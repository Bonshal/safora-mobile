import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';
import { CheckCircle, Shield } from 'lucide-react-native';
import { Text, TouchableOpacity, View } from 'react-native';

export default function WelcomeScreen() {
  return (
    <View className="flex-1 bg-slate-50">
      {/* Header with Gradient */}
      <LinearGradient
        colors={['#0f766e', '#14b8a6']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="pt-16 pb-12 px-6"
      >
        {/* Logo/Brand */}
        <View className="items-center">
          <View className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-3xl items-center justify-center mb-4 border border-white/30">
            <Shield className="h-10 w-10 text-white" />
          </View>
          <Text className="text-3xl font-bold text-white">Safora</Text>
          <Text className="text-white/90 text-center mt-2 text-lg font-medium">
            Your trusted travel safety companion
          </Text>
        </View>
      </LinearGradient>

      {/* Main Content */}
      <View className="flex-1 px-6 -mt-6">
        {/* Features Card */}
        <View className="bg-white rounded-3xl p-8 mb-6 shadow-sm border border-gray-100">
          <Text className="text-2xl font-bold text-gray-900 mb-6">What you'll get</Text>
          
          <View className="space-y-4">
            <View className="flex-row items-center">
              <View className="w-12 h-12 bg-teal-50 rounded-2xl items-center justify-center mr-4">
                <CheckCircle className="h-6 w-6 text-teal-600" />
              </View>
              <View className="flex-1">
                <Text className="text-gray-900 font-semibold text-lg">Real-time Safety Alerts</Text>
                <Text className="text-gray-600">Stay informed about your travel destination</Text>
              </View>
            </View>
            
            <View className="flex-row items-center">
              <View className="w-12 h-12 bg-blue-50 rounded-2xl items-center justify-center mr-4">
                <CheckCircle className="h-6 w-6 text-blue-600" />
              </View>
              <View className="flex-1">
                <Text className="text-gray-900 font-semibold text-lg">Smart Route Planning</Text>
                <Text className="text-gray-600">Optimize your travel routes for safety</Text>
              </View>
            </View>
            
            <View className="flex-row items-center">
              <View className="w-12 h-12 bg-green-50 rounded-2xl items-center justify-center mr-4">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </View>
              <View className="flex-1">
                <Text className="text-gray-900 font-semibold text-lg">Emergency Support</Text>
                <Text className="text-gray-600">24/7 emergency contact system</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View className="space-y-4 ">
          <Link href="/TouristLoginScreen" asChild>
            <TouchableOpacity className="bg-teal-600 rounded-2xl py-4 px-6 shadow-lg mb-4">
              <Text className="text-white text-center font-bold text-lg">
                Sign In to Your Account
              </Text>
            </TouchableOpacity>
          </Link>

          <Link href="/TouristRegistrationScreen" asChild>
            <TouchableOpacity className="bg-white border-2 border-teal-600 rounded-2xl py-4 px-6">
              <Text className="text-teal-600 text-center font-bold text-lg">
                Create New Account
              </Text>
            </TouchableOpacity>
          </Link>
        </View>

        {/* Bottom Text */}
        <View className="items-center mt-8 mb-6">
          <Text className="text-gray-500 text-center">
            Join thousands of safe travelers worldwide
          </Text>
        </View>
      </View>
    </View>
  );
}