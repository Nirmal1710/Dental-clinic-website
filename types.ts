
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
}

export interface Blog {
  id: string;
  title: string;
  videoUrl: string;
  thumbnail: string;
}

export interface AppointmentDetails {
  tokenNumber: string;
  time: string;
  doctorName: string;
  patientName: string;
}

export enum AuthStep {
  METHOD_SELECTION = 'METHOD_SELECTION',
  IDENTIFIER = 'IDENTIFIER',
  OTP = 'OTP',
  FORM = 'FORM',
  SUCCESS = 'SUCCESS'
}
