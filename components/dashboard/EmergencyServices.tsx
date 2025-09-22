
import { AlertTriangle, MapPin, Phone } from 'lucide-react-native';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

const emergencyServices = {
    police: {
      name: 'Sohra Police Station',
      distance: '3 km',
      address: 'Sohra, cheeranpunji',
      phone: '+91-3-3498-0110'
    },
    hospital: {
      name: 'Shillong Civil hospital',
      distance: '5 km',
      address: 'HV9J+3CW, Laban, Lachumiere, Shillong',
      phone: '+91-3-3444-1181'
    }
};

export function EmergencyServices() {
  return (
    <View className="p-4 bg-white rounded-2xl mb-4">
      <Text className="font-semibold text-lg flex-row items-center mb-4">
          <AlertTriangle className="h-5 w-5 text-emerald-600 mr-2" />
          Emergency Services
      </Text>

      <View className="space-y-4">
        {/* Police Station */}
        <View className="p-4 rounded-lg border border-black">
            <Text className="font-semibold mb-2 text-blue-900">Nearest Police Station</Text>
            <View className="flex-row items-center justify-between">
                <View className="flex-1">
                  <Text className="font-medium text-lg text-blue-900">{emergencyServices.police.name}</Text>
                  <Text className="text-sm text-gray-700">{emergencyServices.police.address}</Text>
                  <View className="flex-row items-center gap-1 mt-1">
                    <MapPin className="h-3 w-3 text-blue-600" />
                    <Text className="text-xs text-blue-600 font-medium">{emergencyServices.police.distance} away</Text>
                  </View>
                </View>
                <TouchableOpacity className="bg-emerald-600 rounded-full p-3 ml-2">
                    <Phone className="h-5 w-5 text-white" />
                </TouchableOpacity>
            </View>
        </View>

        {/* Hospital */}
        <View className="p-4 rounded-lg border border-red-100">
            <Text className="font-semibold mb-2 text-red-900">Nearest Hospital</Text>
            <View className="flex-row items-center justify-between">
                <View className="flex-1">
                  <Text className="font-medium text-lg text-red-900">{emergencyServices.hospital.name}</Text>
                  <Text className="text-sm text-gray-700">{emergencyServices.hospital.address}</Text>
                  <View className="flex-row items-center gap-1 mt-1">
                    <MapPin className="h-3 w-3 text-red-600" />
                    <Text className="text-xs text-red-600 font-medium">{emergencyServices.hospital.distance} away</Text>
                  </View>
                </View>
                <TouchableOpacity className="bg-emerald-600 rounded-full p-3 ml-2">
                    <Phone className="h-5 w-5 text-white" />
                </TouchableOpacity>
            </View>
        </View>
      </View>
    </View>
  );
}
