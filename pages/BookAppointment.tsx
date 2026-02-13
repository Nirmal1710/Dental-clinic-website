
import React, { useState, useEffect } from 'react';
import { AuthStep, AppointmentDetails } from '../types';
import { DOCTORS } from '../constants';
import { Phone, Mail, Lock, User, MessageCircle, CheckCircle, ArrowLeft, Smartphone, Send, Database, Globe, BellRing, Code } from 'lucide-react';

const COUNTRY_CODES = [
  { code: '+1', country: 'USA' },
  { code: '+91', country: 'IN' },
  { code: '+44', country: 'UK' },
  { code: '+61', country: 'AU' },
  { code: '+971', country: 'UAE' },
  { code: '+49', country: 'GER' },
  { code: '+33', country: 'FRA' },
  { code: '+81', country: 'JPN' },
];

const BookAppointment: React.FC = () => {
  const [step, setStep] = useState<AuthStep>(AuthStep.METHOD_SELECTION);
  const [method, setMethod] = useState<'email' | 'mobile' | null>(null);
  const [identifier, setIdentifier] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [otp, setOtp] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSimulatedNotification, setShowSimulatedNotification] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    reason: '',
    doctor: DOCTORS[0],
    timestamp: new Date().toISOString()
  });
  const [details, setDetails] = useState<AppointmentDetails | null>(null);

  // Auto-hide simulation notification
  useEffect(() => {
    if (showSimulatedNotification) {
      const timer = setTimeout(() => setShowSimulatedNotification(false), 8000);
      return () => clearTimeout(timer);
    }
  }, [showSimulatedNotification]);

  const handleMethodSelect = (selectedMethod: 'email') => {
    setMethod(selectedMethod);
    setStep(AuthStep.IDENTIFIER);
  };

  const handleIdentifierSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier) return;
    setIsProcessing(true);
    
    // Simulation of API call to backend
    setTimeout(() => {
      setIsProcessing(false);
      setStep(AuthStep.OTP);
      setShowSimulatedNotification(true); // Trigger the "Incoming Message" visual
    }, 1500);
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp === '123456') { 
      setFormData(prev => ({ 
        ...prev, 
        phone: method === 'mobile' ? `${countryCode} ${identifier}` : '', 
        email: method === 'email' ? identifier : '' 
      }));
      setStep(AuthStep.FORM);
    } else {
      alert("Invalid OTP. Use 123456 for this demonstration.");
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // MOCK MERN BACKEND LOGIC
    // This represents what happens in your Express controller & MongoDB model
    const payload = {
      ...formData,
      status: 'confirmed',
      db_id: 'mongo_obj_' + Math.random().toString(36).substr(2, 9),
      verified: true
    };
    
    console.log("POST /api/appointments -> MongoDB Insert:", payload);
    
    await new Promise(resolve => setTimeout(resolve, 1800)); // DB Latency simulation

    const token = `SP-${Math.floor(Math.random() * 9000 + 1000)}`;
    const time = "Scheduled for Tomorrow at 10:45 AM";
    
    setDetails({
      tokenNumber: token,
      time: time,
      doctorName: formData.doctor,
      patientName: formData.name
    });
    
    setIsProcessing(false);
    setStep(AuthStep.SUCCESS);
  };

  const reset = () => {
    setStep(AuthStep.METHOD_SELECTION);
    setMethod(null);
    setIdentifier('');
    setOtp('');
    setFormData({
      name: '',
      email: '',
      phone: '',
      reason: '',
      doctor: DOCTORS[0],
      timestamp: new Date().toISOString()
    });
  };

  return (
    <div className="min-h-[90vh] flex flex-col items-center justify-center py-12 px-4 bg-dental-gradient relative overflow-hidden">
      
      {/* SIMULATED PUSH NOTIFICATION */}
      {showSimulatedNotification && (
        <div className="fixed top-24 right-4 z-[100] max-w-sm w-full animate-in slide-in-from-right-full duration-500">
          <div className="bg-white rounded-2xl shadow-2xl border-l-8 border-blue-600 p-5 flex items-start space-x-4">
            <div className="bg-blue-100 p-2 rounded-full">
              <BellRing className="w-6 h-6 text-blue-600 animate-bounce" />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-black text-blue-600 uppercase tracking-widest">Incoming {method === 'email' ? 'Email' : 'SMS'}</span>
                <button onClick={() => setShowSimulatedNotification(false)} className="text-gray-400 hover:text-gray-600">✕</button>
              </div>
              <p className="text-sm font-bold text-gray-900">Sparkle Dental Security</p>
              <p className="text-xs text-gray-500 mt-1">Your appointment verification code is: <span className="font-mono text-blue-600 font-black text-sm bg-blue-50 px-2 py-0.5 rounded">123456</span>. Valid for 10 minutes.</p>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-2xl w-full bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-white/40 backdrop-blur-md z-10">
        {/* Header */}
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-10 text-white text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
            <Database className="w-32 h-32" />
          </div>
          {step !== AuthStep.METHOD_SELECTION && step !== AuthStep.SUCCESS && (
            <button 
              onClick={() => step === Auth