import { useRouter } from 'expo-router';
import { Bell, HelpCircle, LogOut, Settings, Shield, User } from 'lucide-react-native';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

export default function ProfileScreen() {
  const router = useRouter();

  const handleLogout = () => {
    // Clear any stored auth data here
    router.replace('/welcome');
  };
  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="p-4">
        {/* Profile Header */}
        <View className="bg-white rounded-2xl p-6 mb-4">
          <View className="flex-row items-center gap-4">
            <View className="w-16 h-16 bg-emerald-600 rounded-full items-center justify-center">
              <User className="h-8 w-8 text-white" />
            </View>
            <View className="flex-1">
              <Text className="text-xl font-semibold">John Doe</Text>
              <Text className="text-gray-600">Tourist ID: TR001234</Text>
              <Text className="text-emerald-600 text-sm font-medium">Verified Traveler</Text>
            </View>
          </View>
        </View>

        {/* Profile Options */}
        <View className="bg-white rounded-2xl mb-4">
          <TouchableOpacity className="flex-row items-center gap-4 p-4 border-b border-gray-100">
            <Settings className="h-5 w-5 text-gray-600" />
            <Text className="flex-1 text-base">Account Settings</Text>
            <Text className="text-gray-400">›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity className="flex-row items-center gap-4 p-4 border-b border-gray-100">
            <Bell className="h-5 w-5 text-gray-600" />
            <Text className="flex-1 text-base">Notifications</Text>
            <Text className="text-gray-400">›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity className="flex-row items-center gap-4 p-4 border-b border-gray-100">
            <Shield className="h-5 w-5 text-gray-600" />
            <Text className="flex-1 text-base">Privacy & Security</Text>
            <Text className="text-gray-400">›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity className="flex-row items-center gap-4 p-4">
            <HelpCircle className="h-5 w-5 text-gray-600" />
            <Text className="flex-1 text-base">Help & Support</Text>
            <Text className="text-gray-400">›</Text>
          </TouchableOpacity>
        </View>

        {/* Logout */}
        <TouchableOpacity className="bg-white rounded-2xl p-4 mb-4" onPress={handleLogout}>
          <View className="flex-row items-center gap-4">
            <LogOut className="h-5 w-5 text-red-600" />
            <Text className="text-base text-red-600">Sign Out</Text>
          </View>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}