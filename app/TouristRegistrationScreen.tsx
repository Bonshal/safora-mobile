
import { useRouter } from 'expo-router';
import { ArrowLeft, CheckCircle, FileText, MapPin, Phone, Shield, User } from 'lucide-react-native';
import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { BasicDetailsForm } from '../components/registration/BasicDetailsForm';
import { EmergencyContactsForm } from '../components/registration/EmergencyContactsForm';
import { ItineraryForm } from '../components/registration/ItineraryForm';
import { KYCForm } from '../components/registration/KYCForm';
import { FormData } from '../components/registration/types';

const steps = [
  { id: 1, title: 'Basic Details', icon: User },
  { id: 2, title: 'Emergency Contacts', icon: Phone },
  { id: 3, title: 'KYC Verification', icon: FileText },
  { id: 4, title: 'Trip Itinerary', icon: MapPin }
];

export default function TouristRegistrationScreen() {
  const [currentStep, setCurrentStep] = useState(1);
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({
    // Basic Details
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    passport: '',
    nationality: '',
    dateOfBirth: '',
    
    // Emergency Contacts
    emergencyName: '',
    emergencyPhone: '',
    emergencyRelation: '',
    
    // KYC fields
    kycDocumentType: '',
    kycDocumentNumber: '',
    
    // Itinerary fields
    destinations: '',
    arrivalDate: '',
    departureDate: '',
    accommodation: '',
    purpose: ''
  });

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
      // Handle final submission and navigate to main app
      router.replace('/(tabs)');
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      router.back();
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <BasicDetailsForm formData={formData} setFormData={setFormData} />;
      case 2:
        return <EmergencyContactsForm formData={formData} setFormData={setFormData} />;
      case 3:
        return <KYCForm formData={formData} setFormData={setFormData} />;
      case 4:
        return <ItineraryForm formData={formData} setFormData={setFormData} />;
      default:
        return null;
    }
  };

  return (
    <View className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-white shadow-sm border-b">
        <View className="flex-row items-center gap-4 p-4">
          <TouchableOpacity onPress={handlePrevious}>
            <ArrowLeft className="h-5 w-5 text-gray-900" />
          </TouchableOpacity>
          <View className="flex-row items-center gap-3">
            <View className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center">
              <Shield className="h-6 w-6 text-white" />
            </View>
            <View>
              <Text className="font-semibold text-gray-900">Tourist Registration</Text>
              <Text className="text-sm text-gray-500">Blockchain-based Tourist ID System</Text>
            </View>
          </View>
        </View>
      </View>

      <View className="p-4 max-w-2xl mx-auto">
        {/* Progress Steps */}
        <View className="p-4 mb-6 bg-white rounded-2xl">
          <View className="flex-row items-center justify-between">
            {steps.map((step, index) => (
              <React.Fragment key={step.id}>
                <View className={`flex-row items-center gap-2 ${
                  currentStep >= step.id ? 'text-emerald-600' : 'text-gray-400'
                }`}>
                  <View className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    currentStep >= step.id 
                      ? 'bg-emerald-600' 
                      : 'bg-gray-200'
                  }`}>
                    {currentStep > step.id ? (
                      <CheckCircle className="h-4 w-4 text-white" />
                    ) : (
                      <step.icon className={`h-4 w-4 ${currentStep >= step.id ? 'text-white' : 'text-gray-500'}`} />
                    )}
                  </View>
                  <Text className="text-sm font-medium hidden sm:block">{step.title}</Text>
                </View>
                {index < steps.length - 1 && (
                  <View className={`flex-1 h-0.5 mx-2 ${
                    currentStep > step.id ? 'bg-emerald-600' : 'bg-gray-200'
                  }`} />
                )}
              </React.Fragment>
            ))}
          </View>
        </View>

        {renderStep()}

        {/* Navigation Buttons */}
        <View className="flex-row justify-between mt-6">
          <TouchableOpacity onPress={handlePrevious} className="flex-row items-center bg-white border border-gray-300 rounded-xl px-4 py-2">
            <ArrowLeft className="h-4 w-4 mr-2 text-gray-900" />
            <Text>{currentStep === 1 ? 'Back' : 'Previous'}</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            onPress={handleNext}
            className="bg-emerald-600 rounded-xl px-4 py-2 flex-row items-center"
          >
            <Text className="text-white font-bold">{currentStep === 4 ? 'Generate Tourist ID' : 'Next'}</Text>
            {currentStep === 4 ? (
              <Shield className="h-4 w-4 ml-2 text-white" />
            ) : (
              <ArrowLeft className="h-4 w-4 ml-2 text-white transform rotate-180" />
            )}
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
