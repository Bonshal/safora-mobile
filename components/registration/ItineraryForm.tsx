
import { MapPin } from 'lucide-react-native';
import React from 'react';
import { Text, TextInput, View } from 'react-native';
import { FormComponentProps, FormData } from './types';

export function ItineraryForm({ formData, setFormData }: FormComponentProps) {
  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <View className="p-6 bg-white rounded-2xl">
      <Text className="text-xl font-semibold mb-6 flex items-center gap-2">
        <MapPin className="h-5 w-5 text-emerald-600" />
        Trip Itinerary
      </Text>

      <View className="space-y-4">
        <View>
          <Text className="block text-sm font-medium mb-2">Destinations to Visit *</Text>
          <TextInput
            value={formData.destinations}
            onChangeText={(value) => handleInputChange('destinations', value)}
            placeholder="List the places you plan to visit"
            multiline
            numberOfLines={3}
            className="w-full bg-white border border-gray-200 rounded-xl h-24 px-4 py-2"
          />
        </View>

        {/* ... other fields ... */}
      </View>
    </View>
  );
}
