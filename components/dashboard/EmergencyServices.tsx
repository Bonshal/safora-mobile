
import { Hospital, Phone, Shield } from 'lucide-react-native';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

const emergencyServices = [
  {
    id: 'police',
    name: 'Sohra Police Station',
    distance: '3 km',
    icon: Shield,
    color: '#3B82F6',
    bgColor: '#EFF6FF'
  },
  {
    id: 'hospital',
    name: 'Shillong Civil Hospital',
    distance: '5 km',
    icon: Hospital,
    color: '#EF4444',
    bgColor: '#FEF2F2'
  }
];

export function EmergencyServices() {
  return (
    <View>
      {emergencyServices.map((service, index) => {
        const IconComponent = service.icon;
        return (
          <TouchableOpacity 
            key={service.id}
            className={`flex-row items-center justify-between p-4 rounded-2xl border border-gray-100 ${index > 0 ? 'mt-6' : ''}`}
            style={{ backgroundColor: service.bgColor }}
          >
            <View className="flex-row items-center flex-1">
              <View 
                className="p-3 rounded-xl mr-4"
                style={{ backgroundColor: service.color }}
              >
                <IconComponent size={20} color="white" />
              </View>
              <View className="flex-1">
                <Text className="font-semibold text-gray-900 text-base">{service.name}</Text>
                <Text className="text-gray-500 text-sm">{service.distance} away</Text>
              </View>
            </View>
            <View 
              className="p-3 rounded-full"
              style={{ backgroundColor: service.color }}
            >
              <Phone size={18} color="white" />
            </View>
          </TouchableOpacity>
        );
      })}
      
      {/* Emergency Hotline */}
      <TouchableOpacity className="flex-row items-center justify-between p-4 rounded-2xl bg-gray-900 mt-6">
        <View className="flex-row items-center flex-1">
          <View className="p-3 rounded-xl mr-4 bg-gray-700">
            <Phone size={20} color="white" />
          </View>
          <View className="flex-1">
            <Text className="font-semibold text-white text-base">Emergency Hotline</Text>
            <Text className="text-gray-300 text-sm">24/7 • Call 112</Text>
          </View>
        </View>
        <View className="p-3 rounded-full bg-red-500">
          <Phone size={18} color="white" />
        </View>
      </TouchableOpacity>
    </View>
  );
}
