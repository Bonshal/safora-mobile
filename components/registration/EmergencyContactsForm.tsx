
import { Phone } from 'lucide-react-native';
import React from 'react';
import { Text, TextInput, View } from 'react-native';
import { FormComponentProps, FormData } from './types';

export function EmergencyContactsForm({ formData, setFormData }: FormComponentProps) {
  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <View className="bg-white rounded-2xl shadow-sm border border-gray-100 mx-2 p-4">
      <View className="flex-row items-center mb-4">
        <View className="w-10 h-10 bg-teal-50 rounded-xl items-center justify-center mr-3">
          <Phone className="h-5 w-5 text-teal-600" />
        </View>
        <Text className="text-xl font-bold text-gray-900">Emergency Contacts</Text>
      </View>

      <View className="space-y-4">
        <View>
          <Text className="text-sm font-semibold text-gray-900 mb-2">Contact Name *</Text>
          <TextInput
            value={formData.emergencyName}
            onChangeText={(value) => handleInputChange('emergencyName', value)}
            placeholder="Enter emergency contact name"
            placeholderTextColor="#9CA3AF"
            className="w-full bg-slate-50 border border-gray-200 rounded-xl h-12 px-4 text-sm text-gray-900"
          />
        </View>

        <View className="flex-row gap-3">
          <View className="flex-1">
            <Text className="text-sm font-semibold text-gray-900 mb-2">Phone Number *</Text>
            <TextInput
              keyboardType="phone-pad"
              value={formData.emergencyPhone}
              onChangeText={(value) => handleInputChange('emergencyPhone', value)}
              placeholder="Enter phone number"
              placeholderTextColor="#9CA3AF"
              className="w-full bg-slate-50 border border-gray-200 rounded-xl h-12 px-4 text-sm text-gray-900"
            />
          </View>
          <View className="flex-1">
            <Text className="text-sm font-semibold text-gray-900 mb-2">Relationship *</Text>
            <TextInput
              value={formData.emergencyRelation}
              onChangeText={(value) => handleInputChange('emergencyRelation', value)}
              placeholder="e.g. Parent, Spouse"
              placeholderTextColor="#9CA3AF"
              className="w-full bg-slate-50 border border-gray-200 rounded-xl h-12 px-4 text-sm text-gray-900"
            />
          </View>
        </View>
      </View>
    </View>
  );
}
