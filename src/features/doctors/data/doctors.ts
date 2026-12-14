import type { ImageSourcePropType } from 'react-native';
import type { AppLanguage } from '../../../shared/types/navigation';

export interface LocalizedText {
  en: string;
  hi: string;
}

export interface DoctorProfile {
  id: string;
  name: LocalizedText;
  specialty: LocalizedText;
  slot: LocalizedText;
  languages: LocalizedText;
  clinic: LocalizedText;
  fee: number;
  experienceYears: number;
  avatar: ImageSourcePropType;
}

const doctor1 = require('../../../assets/images/doctors/doctor_1.jpg');
const doctor2 = require('../../../assets/images/doctors/doctor_2.jpg');
const doctor3 = require('../../../assets/images/doctors/doctor_3.jpg');
const doctor4 = require('../../../assets/images/doctors/doctor_4.jpg');
const doctor5 = require('../../../assets/images/doctors/doctor_5.jpg');

export const DOCTORS: readonly DoctorProfile[] = [
  {
    id: 'ananya',
    name: { en: 'Dr. Ananya Reddy', hi: 'डॉ. अनन्या रेड्डी' },
    specialty: { en: 'General Physician', hi: 'जनरल फिजिशियन' },
    slot: { en: 'Today 10:30 AM', hi: 'आज 10:30 AM' },
    languages: {
      en: 'English, Telugu, Hindi',
      hi: 'अंग्रेज़ी, तेलुगु, हिन्दी',
    },
    clinic: { en: 'Jubilee Care Clinic, Hyderabad', hi: 'जुबली केयर क्लिनिक, हैदराबाद' },
    fee: 500,
    experienceYears: 9,
    avatar: doctor1,
  },
  {
    id: 'rahul',
    name: { en: 'Dr. Rahul Sharma', hi: 'डॉ. राहुल शर्मा' },
    specialty: { en: 'Cardiologist', hi: 'हृदय रोग विशेषज्ञ' },
    slot: { en: 'Today 4:00 PM', hi: 'आज 4:00 PM' },
    languages: { en: 'English, Hindi', hi: 'अंग्रेज़ी, हिन्दी' },
    clinic: { en: 'Arogya Heart Centre, Banjara Hills', hi: 'आरोग्य हार्ट सेंटर, बंजारा हिल्स' },
    fee: 900,
    experienceYears: 14,
    avatar: doctor2,
  },
  {
    id: 'meera',
    name: { en: 'Dr. Meera Nair', hi: 'डॉ. मीरा नायर' },
    specialty: { en: 'Pediatrician', hi: 'बाल रोग विशेषज्ञ' },
    slot: { en: 'Today 11:15 AM', hi: 'आज 11:15 AM' },
    languages: { en: 'English, Hindi, Malayalam', hi: 'अंग्रेज़ी, हिन्दी, मलयालम' },
    clinic: { en: 'Prana Child Care, Madhapur', hi: 'प्राण चाइल्ड केयर, माधापुर' },
    fee: 600,
    experienceYears: 11,
    avatar: doctor3,
  },
  {
    id: 'vikram',
    name: { en: 'Dr. Vikram Rao', hi: 'डॉ. विक्रम राव' },
    specialty: { en: 'Diabetologist', hi: 'मधुमेह विशेषज्ञ' },
    slot: { en: 'Today 5:30 PM', hi: 'आज 5:30 PM' },
    languages: { en: 'English, Telugu, Hindi', hi: 'अंग्रेज़ी, तेलुगु, हिन्दी' },
    clinic: { en: 'Deccan Metabolic Clinic, Vijayawada', hi: 'डेक्कन मेटाबोलिक क्लिनिक, विजयवाड़ा' },
    fee: 750,
    experienceYears: 18,
    avatar: doctor4,
  },
  {
    id: 'priya',
    name: { en: 'Dr. Priya Verma', hi: 'डॉ. प्रिया वर्मा' },
    specialty: { en: 'Dermatologist', hi: 'त्वचा रोग विशेषज्ञ' },
    slot: { en: 'Today 12:00 PM', hi: 'आज 12:00 PM' },
    languages: { en: 'English, Hindi', hi: 'अंग्रेज़ी, हिन्दी' },
    clinic: { en: 'Lumina Skin Care, Gachibowli', hi: 'ल्यूमिना स्किन केयर, गाचीबोवली' },
    fee: 650,
    experienceYears: 7,
    avatar: doctor5,
  },
  {
    id: 'karthik',
    name: { en: 'Dr. Karthik Deshmukh', hi: 'डॉ. कार्तिक देशमुख' },
    specialty: { en: 'Orthopedic Specialist', hi: 'हड्डी रोग विशेषज्ञ' },
    slot: { en: 'Today 6:15 PM', hi: 'आज 6:15 PM' },
    languages: { en: 'English, Hindi, Marathi', hi: 'अंग्रेज़ी, हिन्दी, मराठी' },
    clinic: { en: 'Motion Spine Clinic, Kondapur', hi: 'मोशन स्पाइन क्लिनिक, कोंडापुर' },
    fee: 850,
    experienceYears: 12,
    avatar: doctor2,
  },
  {
    id: 'sunita',
    name: { en: 'Dr. Sunita Kulkarni', hi: 'डॉ. सुनीता कुलकर्णी' },
    specialty: { en: 'Gynecologist', hi: 'स्त्री रोग विशेषज्ञ' },
    slot: { en: 'Tomorrow 9:30 AM', hi: 'कल 9:30 AM' },
    languages: { en: 'English, Hindi, Telugu', hi: 'अंग्रेज़ी, हिन्दी, तेलुगु' },
    clinic: { en: 'Swastha Women Clinic, Secunderabad', hi: 'स्वस्थ महिला क्लिनिक, सिकंदराबाद' },
    fee: 800,
    experienceYears: 15,
    avatar: doctor3,
  },
  {
    id: 'arvind',
    name: { en: 'Dr. Arvind Joshi', hi: 'डॉ. अरविंद जोशी' },
    specialty: { en: 'ENT Specialist', hi: 'ईएनटी विशेषज्ञ' },
    slot: { en: 'Today 3:00 PM', hi: 'आज 3:00 PM' },
    languages: { en: 'English, Hindi', hi: 'अंग्रेज़ी, हिन्दी' },
    clinic: { en: 'Surya ENT Care, Vijayawada', hi: 'सूर्या ईएनटी केयर, विजयवाड़ा' },
    fee: 550,
    experienceYears: 16,
    avatar: doctor4,
  },
  {
    id: 'sneha',
    name: { en: 'Dr. Sneha Iyer', hi: 'डॉ. स्नेहा अय्यर' },
    specialty: { en: 'Ophthalmologist', hi: 'नेत्र रोग विशेषज्ञ' },
    slot: { en: 'Tomorrow 10:00 AM', hi: 'कल 10:00 AM' },
    languages: { en: 'English, Tamil, Hindi', hi: 'अंग्रेज़ी, तमिल, हिन्दी' },
    clinic: { en: 'Drishti Eye Centre, Begumpet', hi: 'दृष्टि आई सेंटर, बेगमपेट' },
    fee: 600,
    experienceYears: 10,
    avatar: doctor1,
  },
  {
    id: 'kavita',
    name: { en: 'Dr. Kavita Menon', hi: 'डॉ. कविता मेनन' },
    specialty: { en: 'Neurologist', hi: 'न्यूरोलॉजिस्ट' },
    slot: { en: 'Tomorrow 11:30 AM', hi: 'कल 11:30 AM' },
    languages: { en: 'English, Hindi, Malayalam', hi: 'अंग्रेज़ी, हिन्दी, मलयालम' },
    clinic: { en: 'Synapse Neuro Clinic, Somajiguda', hi: 'सिनैप्स न्यूरो क्लिनिक, सोमाजीगुडा' },
    fee: 1100,
    experienceYears: 13,
    avatar: doctor5,
  },
];

export function getDoctorField(field: LocalizedText, lang: AppLanguage): string {
  return lang === 'hi' ? field.hi : field.en;
}
