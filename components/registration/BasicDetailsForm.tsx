
import { ChevronDown, User } from 'lucide-react-native';
import React, { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { FormComponentProps, FormData } from './types';

export function BasicDetailsForm({ formData, setFormData }: FormComponentProps) {
  const [showGenderDropdown, setShowGenderDropdown] = useState(false);
  
  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const genderOptions = ['Male', 'Female', 'Other'];

  return (
    <View className="bg-white rounded-2xl shadow-sm border border-gray-100 mx-2 p-4">
      <View className="flex-row items-center mb-4">
        <View className="w-10 h-10 bg-teal-50 rounded-xl items-center justify-center mr-3">
          <User className="h-5 w-5 text-teal-600" />
        </View>
        <Text className="text-xl font-bold text-gray-900">Basic Details</Text>
      </View>
      
      <View className="space-y-4">
        <View className="flex-row gap-4 mb-2">
          <View className="flex-1">
            <Text className="text-sm font-semibold text-gray-900 mb-2">First Name *</Text>
            <TextInput
              value={formData.firstName}
              onChangeText={(value) => handleInputChange('firstName', value)}
              placeholder="Enter first name"
              placeholderTextColor="#9CA3AF"
              className="w-full bg-slate-50 border border-gray-200 rounded-xl h-12 px-4 text-sm text-gray-900"
            />
          </View>
          <View className="flex-1">
            <Text className="text-sm font-semibold text-gray-900 mb-2">Last Name *</Text>
            <TextInput
              value={formData.lastName}
              onChangeText={(value) => handleInputChange('lastName', value)}
              placeholder="Enter last name"
              placeholderTextColor="#9CA3AF"
              className="w-full bg-slate-50 border border-gray-200 rounded-xl h-12 px-4 text-sm text-gray-900"
            />
          </View>
        </View>

        <View className='mb-2'>
          <Text className="text-sm font-semibold text-gray-900 mb-2">Email Address *</Text>
          <TextInput
            keyboardType="email-address"
            autoCapitalize="none"
            value={formData.email}
            onChangeText={(value) => handleInputChange('email', value)}
            placeholder="Enter email address"
            placeholderTextColor="#9CA3AF"
            className="w-full bg-slate-50 border border-gray-200 rounded-xl h-12 px-4 text-sm text-gray-900"
          />
        </View>

        <View className="flex-row gap-3 mb-2">
          <View className="flex-1">
            <Text className="text-sm font-semibold text-gray-900 mb-2">Phone Number *</Text>
            <TextInput
              keyboardType="phone-pad"
              value={formData.phone}
              onChangeText={(value) => handleInputChange('phone', value)}
              placeholder="Enter phone"
              placeholderTextColor="#9CA3AF"
              className="w-full bg-slate-50 border border-gray-200 rounded-xl h-12 px-4 text-sm text-gray-900"
            />
          </View>
          <View className="flex-1">
            <Text className="text-sm font-semibold text-gray-900 mb-2">Gender *</Text>
            <TouchableOpacity 
              className="w-full bg-slate-50 border border-gray-200 rounded-xl h-12 px-4 flex-row items-center justify-between"
              onPress={() => setShowGenderDropdown(!showGenderDropdown)}
            >
              <Text className={`text-sm ${formData.gender ? 'text-gray-900' : 'text-gray-500'}`}>
                {formData.gender || 'Select gender'}
              </Text>
              <ChevronDown className="h-4 w-4 text-gray-500" />
            </TouchableOpacity>
            
            {showGenderDropdown && (
              <View className="bg-white border border-gray-200 rounded-xl mt-1 shadow-sm">
                {genderOptions.map((option, index) => (
                  <TouchableOpacity
                    key={option}
                    className={`px-4 py-3 ${index < genderOptions.length - 1 ? 'border-b border-gray-100' : ''}`}
                    onPress={() => {
                      handleInputChange('gender', option);
                      setShowGenderDropdown(false);
                    }}
                  >
                    <Text className="text-sm text-gray-900">{option}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        </View>

        <View className="flex-row gap-3">
          <View className="flex-1">
            <Text className="text-sm font-semibold text-gray-900 mb-2">Nationality *</Text>
            <TextInput
              value={formData.nationality}
              onChangeText={(value) => handleInputChange('nationality', value)}
              placeholder="Enter nationality"
              placeholderTextColor="#9CA3AF"
              className="w-full bg-slate-50 border border-gray-200 rounded-xl h-12 px-4 text-sm text-gray-900"
            />
          </View>
          <View className="flex-1">
            <Text className="text-sm font-semibold text-gray-900 mb-2">Date of Birth *</Text>
            <TextInput
              value={formData.dateOfBirth}
              onChangeText={(value) => handleInputChange('dateOfBirth', value)}
              placeholder="DD/MM/YYYY"
              placeholderTextColor="#9CA3AF"
              className="w-full bg-slate-50 border border-gray-200 rounded-xl h-12 px-4 text-sm text-gray-900"
            />
          </View>
        </View>
      </View>
    </View>
  );
}
