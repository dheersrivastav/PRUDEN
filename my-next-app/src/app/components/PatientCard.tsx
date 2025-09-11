import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

interface Contact {
  address: string;
  number: string;
  email: string;
}

interface Patient {
  patient_id: number;
  patient_name: string;
  age: number;
  photo_url: string | null;
  contact: Contact[];
  medical_issue: 'fever' | 'headache' | 'sore throat' | 'sprained ankle' | 'rash' | 'ear infection' | 'sinusitis' | string; // Add 'string' as fallback
}

const PatientCard: React.FC<{ patient: Patient }> = ({ patient }) => {
  const getMedicalIssueColor = (issue: Patient['medical_issue']) => {
    const colors: Record<string, string> = {
      fever: 'bg-red-100 text-red-700',
      headache: 'bg-orange-100 text-orange-700',
      'sore throat': 'bg-yellow-100 text-yellow-700',
      'sprained ankle': 'bg-green-100 text-green-700',
      rash: 'bg-pink-100 text-pink-700',
      'ear infection': 'bg-cyan-100 text-cyan-700',
      sinusitis: 'bg-purple-100 text-purple-700',
    };
    return colors[issue] || 'bg-gray-100 !text-black';
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const getAvatarColor = (id: number) => {
    const colors = [
      'bg-blue-500',
      'bg-purple-500',
      'bg-pink-500',
      'bg-green-500',
      'bg-yellow-500',
      'bg-indigo-500',
      'bg-red-500',
      'bg-teal-500',
    ];
    return colors[id % colors.length];
  };

  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-4 hover:shadow-md transition-shadow ">
      {/* Header with Avatar, Name, and Age */}
      <div className="flex items-start justify-between mb-4 bg-[#B5D1FE82] p-3 rounded-t-lg">
        <div className="flex items-center space-x-3">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold text-sm ${getAvatarColor(patient.patient_id)}`}>
            {getInitials(patient.patient_name)}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 text-sm">
              {patient.patient_name}
            </h3>
            <p className="text-xs text-gray-500">
              ID-{String(patient.patient_id).padStart(4, '0')}
            </p>
          </div>
        </div>
        <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-500 text-white">
          Age {patient.age}
        </span>
      </div>

      <div className="mb-4">
        <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded ${getMedicalIssueColor(patient.medical_issue)}`}>
          {patient.medical_issue}
        </span>
      </div>

      <div className="space-y-2">
        {/* Address */}
        <div className="flex items-start space-x-2">
          <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
          <span className="text-xs !text-black ">
            {patient.contact?.[0]?.address || 'N/A'}
          </span>
        </div>

        {/* Phone */}
        <div className="flex items-center space-x-2">
          <Phone className="w-4 h-4 text-gray-400 flex-shrink-0" />
          <span className="text-xs !text-black ">
            {patient.contact?.[0]?.number || 'N/A'}
          </span>
        </div>

        {/* Email */}
        <div className="flex items-start space-x-2">
          <Mail className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
          <span className="text-xs !text-black break-all">
            {patient.contact?.[0]?.email === 'N/A' ? 'N/A' : patient.contact?.[0]?.email || 'N/A'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default PatientCard;
