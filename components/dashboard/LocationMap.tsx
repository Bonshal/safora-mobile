
import { Navigation } from 'lucide-react-native';
import { Image, Text, TouchableOpacity, View } from 'react-native';

interface LocationMapProps {
  currentLocation?: string;
}

export function LocationMap({ currentLocation }: LocationMapProps) {
  return (
    <View className="p-4 bg-white rounded-2xl mb-4">
      <View className="flex-row items-center justify-between mb-4">
        <Text className="font-medium flex-row items-center">
          <Navigation className="h-5 w-5 text-emerald-600 mr-2" />
          Your Location
        </Text>
        <TouchableOpacity className="border border-gray-300 rounded-full px-3 py-1">
          <Text>Navigate</Text>
        </TouchableOpacity>
      </View>
      
      <View className="relative h-48 bg-gray-100 rounded-lg overflow-hidden">
        <Image 
          source={require('../../assets/images/icon.png')}
          className="w-full h-full"
          resizeMode="cover"
        />
        <View className="absolute inset-0 bg-black/20" />
        <View className="absolute bottom-4 left-4 right-4">
          <View className="bg-white/90 rounded-lg p-3">
            <View className="flex-row items-center gap-2">
              <View className="w-3 h-3 bg-emerald-600 rounded-full" />
              <View>
                <Text className="font-medium text-sm">Current Location</Text>
                <Text className="text-xs text-gray-600">{currentLocation}</Text>
              </View>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}
