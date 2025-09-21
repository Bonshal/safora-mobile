
import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { ArrowLeft, Shield, User, Phone, FileText, MapPin, CheckCircle } from 'lucide-react-native';
import { styled } from 'nativewind';
import { BasicDetailsForm } from '../components/registration/BasicDetailsForm';
import { EmergencyContactsForm } from '../components/registration/EmergencyContactsForm';
import { KYCForm } from '../components/registration/KYCForm';
import { ItineraryForm } from '../components/registration/ItineraryForm';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);

const steps = [
  { id: 1, title: 'Basic Details', icon: User },
  { id: 2, title: 'Emergency Contacts', icon: Phone },
  { id: 3, title: 'KYC Verification', icon: FileText },
  { id: 4, title: 'Trip Itinerary', icon: MapPin }
];

export function TouristRegistrationScreen({ navigation }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // ... initial form data
  });

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
      // Handle final submission
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      navigation.goBack();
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
    <StyledView className="flex-1 bg-gray-50">
      {/* Header */}
      <StyledView className="bg-white shadow-sm border-b">
        <StyledView className="flex-row items-center gap-4 p-4">
          <StyledTouchableOpacity onPress={handlePrevious}>
            <ArrowLeft className="h-5 w-5 text-gray-900" />
          </StyledTouchableOpacity>
          <StyledView className="flex-row items-center gap-3">
            <StyledView className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center">
              <Shield className="h-6 w-6 text-white" />
            </StyledView>
            <StyledView>
              <StyledText className="font-semibold text-gray-900">Tourist Registration</StyledText>
              <StyledText className="text-sm text-gray-500">Blockchain-based Tourist ID System</StyledText>
            </StyledView>
          </StyledView>
        </StyledView>
      </StyledView>

      <StyledView className="p-4 max-w-2xl mx-auto">
        {/* Progress Steps */}
        <StyledView className="p-4 mb-6 bg-white rounded-2xl">
          <StyledView className="flex-row items-center justify-between">
            {steps.map((step, index) => (
              <React.Fragment key={step.id}>
                <StyledView className={`flex-row items-center gap-2 ${
                  currentStep >= step.id ? 'text-emerald-600' : 'text-gray-400'
                }`}>
                  <StyledView className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    currentStep >= step.id 
                      ? 'bg-emerald-600' 
                      : 'bg-gray-200'
                  }`}>
                    {currentStep > step.id ? (
                      <CheckCircle className="h-4 w-4 text-white" />
                    ) : (
                      <step.icon className={`h-4 w-4 ${currentStep >= step.id ? 'text-white' : 'text-gray-500'}`} />
                    )}
                  </StyledView>
                  <StyledText className="text-sm font-medium hidden sm:block">{step.title}</StyledText>
                </StyledView>
                {index < steps.length - 1 && (
                  <StyledView className={`flex-1 h-0.5 mx-2 ${
                    currentStep > step.id ? 'bg-emerald-600' : 'bg-gray-200'
                  }`} />
                )}
              </React.Fragment>
            ))}
          </StyledView>
        </StyledView>

        {renderStep()}

        {/* Navigation Buttons */}
        <StyledView className="flex-row justify-between mt-6">
          <StyledTouchableOpacity variant="outline" onPress={handlePrevious} className="flex-row items-center bg-white border border-gray-300 rounded-xl px-4 py-2">
            <ArrowLeft className="h-4 w-4 mr-2 text-gray-900" />
            <StyledText>{currentStep === 1 ? 'Back' : 'Previous'}</StyledText>
          </StyledTouchableOpacity>
          
          <StyledTouchableOpacity 
            onPress={handleNext}
            className="bg-emerald-600 rounded-xl px-4 py-2 flex-row items-center"
          >
            <StyledText className="text-white font-bold">{currentStep === 4 ? 'Generate Tourist ID' : 'Next'}</StyledText>
            {currentStep === 4 ? (
              <Shield className="h-4 w-4 ml-2 text-white" />
            ) : (
              <ArrowLeft className="h-4 w-4 ml-2 text-white transform rotate-180" />
            )}
          </StyledTouchableOpacity>
        </StyledView>
      </StyledView>
    </StyledView>
  );
}
