
import { useRouter } from 'expo-router';
import { ArrowLeft, ArrowRight, CheckCircle, FileText, MapPin, Phone, Shield, User } from 'lucide-react-native';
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
  
  // Add safety check for router
  React.useEffect(() => {
    if (!router) {
      console.warn('Router is not available');
    }
  }, [router]);
  const [formData, setFormData] = useState<FormData>({
    // Basic Details
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    gender: '',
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
    try {
      if (currentStep < 4) {
        setCurrentStep(currentStep + 1);
      } else {
        // Handle final submission and navigate to main app
        if (router) {
          router.replace('/(tabs)');
        } else {
          console.error('Router not available for final navigation');
          // Fallback - you could implement alternative navigation here
        }
      }
    } catch (error) {
      console.error('Navigation error in handleNext:', error);
    }
  };

  const handlePrevious = () => {
    try {
      if (currentStep > 1) {
        setCurrentStep(currentStep - 1);
      } else {
        if (router) {
          router.back();
        } else {
          console.error('Router not available for back navigation');
          // Fallback navigation
        }
      }
    } catch (error) {
      console.error('Navigation error in handlePrevious:', error);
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
    <View className="flex-1 bg-slate-50">
      {/* Header */}
      <View className="bg-white shadow-sm border-b border-gray-100">
        <View className="flex-row items-center gap-4 px-6 pt-16 pb-4">
          <TouchableOpacity 
            onPress={handlePrevious}
            className="p-2 -ml-2 bg-gray-50 rounded-2xl"
          >
            <ArrowLeft className="h-6 w-6 text-gray-900" />
          </TouchableOpacity>
          <View className="flex-row items-center gap-3">
            <View className="w-12 h-12 bg-teal-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Shield className="h-7 w-7 text-white" />
            </View>
            <View>
              <Text className="text-xl font-bold text-gray-900">Tourist Registration</Text>
              <Text className="text-sm text-gray-500 font-medium">Secure Registration System</Text>
            </View>
          </View>
        </View>
      </View>

      <View className="flex-1 px-4 py-4">
        {/* Progress Steps */}
        <View className="bg-white rounded-2xl shadow-sm border border-gray-100 mx-2 mb-4 p-4">
          <View className="flex-row items-center justify-between">
            {steps.map((step, index) => (
              <React.Fragment key={step.id}>
                <View className={`flex-row items-center gap-2 ${
                  currentStep >= step.id ? 'text-teal-600' : 'text-gray-400'
                }`}>
                  <View className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                    currentStep >= step.id 
                      ? 'bg-teal-600 shadow-sm' 
                      : 'bg-gray-100'
                  }`}>
                    {currentStep > step.id ? (
                      <CheckCircle className="h-4 w-4 text-white" />
                    ) : (
                      <step.icon 
                        size={16} 
                        color={currentStep >= step.id ? '#ffffff' : '#6b7280'} 
                      />
                    )}
                  </View>
                  <Text className="text-xs font-medium hidden sm:block">{step.title}</Text>
                </View>
                {index < steps.length - 1 && (
                  <View className={`flex-1 h-0.5 mx-2 rounded-full ${
                    currentStep > step.id ? 'bg-teal-600' : 'bg-gray-200'
                  }`} />
                )}
              </React.Fragment>
            ))}
          </View>
        </View>

        {renderStep()}

        {/* Navigation Buttons */}
        <View className="flex-row justify-between mx-2 mt-4 gap-3">
          <TouchableOpacity 
            onPress={handlePrevious} 
            className="flex-row items-center bg-white border border-gray-300 rounded-xl px-4 py-3 flex-1"
          >
            <ArrowLeft className="h-4 w-4 mr-2 text-gray-700" />
            <Text className="font-semibold text-gray-700">{currentStep === 1 ? 'Back' : 'Previous'}</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            onPress={handleNext}
            className="bg-teal-600 rounded-xl px-4 py-3 flex-row items-center flex-1 shadow-sm"
          >
            <Text className="text-white font-semibold text-base flex-1 text-center">
              {currentStep === 4 ? 'Generate Tourist ID' : 'Next'}
            </Text>
            {currentStep === 4 ? (
              <Shield className="h-4 w-4 ml-2 text-white" />
            ) : (
              <ArrowRight className="h-4 w-4 ml-2 text-white" />
            )}
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
