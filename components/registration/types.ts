export interface FormData {
  // Basic Details
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  passport: string;
  nationality: string;
  dateOfBirth: string;
  
  // Emergency Contacts
  emergencyName: string;
  emergencyPhone: string;
  emergencyRelation: string;
  
  // KYC fields
  kycDocumentType: string;
  kycDocumentNumber: string;
  
  // Itinerary fields
  destinations: string;
  arrivalDate: string;
  departureDate: string;
  accommodation: string;
  purpose: string;
}

export interface FormComponentProps {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
}