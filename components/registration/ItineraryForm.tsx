
import { MapPin } from 'lucide-react-native';
import React from 'react';
import { Text, TextInput, View } from 'react-native';
import { FormComponentProps, FormData } from './types';

export function ItineraryForm({ formData, setFormData }: FormComponentProps) {
  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <View className="bg-white rounded-2xl shadow-sm border border-gray-100 mx-2 p-4">
      <View className="flex-row items-center mb-4">
        <View className="w-10 h-10 bg-teal-50 rounded-xl items-center justify-center mr-3">
          <MapPin className="h-5 w-5 text-teal-600" />
        </View>
        <Text className="text-xl font-bold text-gray-900">Trip Itinerary</Text>
      </View>

      <View className="space-y-4">
        <View>
          <Text className="text-sm font-semibold text-gray-900 mb-2">Destinations to Visit *</Text>
          <TextInput
            value={formData.destinations}
            onChangeText={(value) => handleInputChange('destinations', value)}
            placeholder="List the places you plan to visit"
            placeholderTextColor="#9CA3AF"
            multiline
            numberOfLines={3}
            className="w-full bg-slate-50 border border-gray-200 rounded-xl h-20 px-4 py-3 text-sm text-gray-900"
            textAlignVertical="top"
          />
        </View>

        <View className="flex-row gap-3">
          <View className="flex-1">
            <Text className="text-sm font-semibold text-gray-900 mb-2">Arrival Date *</Text>
            <TextInput
              value={formData.arrivalDate}
              onChangeText={(value) => handleInputChange('arrivalDate', value)}
              placeholder="DD/MM/YYYY"
              placeholderTextColor="#9CA3AF"
              className="w-full bg-slate-50 border border-gray-200 rounded-xl h-12 px-4 text-sm text-gray-900"
            />
          </View>
          <View className="flex-1">
            <Text className="text-sm font-semibold text-gray-900 mb-2">Departure Date *</Text>
            <TextInput
              value={formData.departureDate}
              onChangeText={(value) => handleInputChange('departureDate', value)}
              placeholder="DD/MM/YYYY"
              placeholderTextColor="#9CA3AF"
              className="w-full bg-slate-50 border border-gray-200 rounded-xl h-12 px-4 text-sm text-gray-900"
            />
          </View>
        </View>

        <View>
          <Text className="text-sm font-semibold text-gray-900 mb-2">Accommodation Details</Text>
          <TextInput
            value={formData.accommodation}
            onChangeText={(value) => handleInputChange('accommodation', value)}
            placeholder="Hotel name, address, etc."
            placeholderTextColor="#9CA3AF"
            multiline
            numberOfLines={2}
            className="w-full bg-slate-50 border border-gray-200 rounded-xl h-16 px-4 py-3 text-sm text-gray-900"
            textAlignVertical="top"
          />
        </View>

        <View>
          <Text className="text-sm font-semibold text-gray-900 mb-2">Purpose of Visit *</Text>
          <TextInput
            value={formData.purpose}
            onChangeText={(value) => handleInputChange('purpose', value)}
            placeholder="Tourism, Business, Education, etc."
            placeholderTextColor="#9CA3AF"
            className="w-full bg-slate-50 border border-gray-200 rounded-xl h-12 px-4 text-sm text-gray-900"
          />
        </View>
      </View>
    </View>
  );
}
