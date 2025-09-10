// interface Patient {
//   patient_id: number;
//   patient_name: string;
//   age: number;
//   photo_url: string | null;
//   medical_issue: string;
// }

// const PatientRow: React.FC<{ patient: Patient }> = ({ patient }) => {
//   return (
//     <div className="flex items-center justify-between border-b py-4">
//       {patient.photo_url ? (
//         <img src={patient.photo_url} alt={patient.patient_name} className="w-16 h-16 object-cover" />
//       ) : (
//         <div className="w-16 h-16 bg-gray-300"></div>
//       )}
//       <div className="flex-1 ml-4">
//         <h3>{patient.patient_name}</h3>
//         <p>Age: {patient.age}</p>
//       </div>
//       <p>{patient.medical_issue}</p>
//     </div>
//   );
// };

// export default PatientRow;


// PatientRow.tsx - Table View Component
import React from 'react';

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
  medical_issue: string;
}

const PatientRow: React.FC<{ patient: Patient }> = ({ patient }) => {
  const getMedicalIssueColor = (issue: string) => {
    const colors = {
      'fever': 'bg-red-100 text-red-700',
      'headache': 'bg-orange-100 text-orange-700',
      'sore throat': 'bg-yellow-100 text-yellow-700',
      'sprained ankle': 'bg-green-100 text-green-700',
      'rash': 'bg-pink-100 text-pink-700',
      'ear infection': 'bg-cyan-100 text-cyan-700',
      'sinusitis': 'bg-purple-100 text-purple-700'
    };
    return colors[issue] || 'bg-gray-100 text-gray-700 border border-gray-200';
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
      'bg-teal-500'
    ];
    return colors[id % colors.length];
  };

  return (
    <tr className="border-b border-gray-400 hover:bg-gray-50">

      <td className="py-4 px-4 text-sm text-gray-600 font-medium">
        ID-{String(patient.patient_id).padStart(4, '0')}
      </td>


      <td className="py-4 px-4">
        <div className="flex items-center space-x-3">
          <div className={`w-10 h-10 rounded-md flex items-center justify-center text-white text-sm font-semibold ${getAvatarColor(patient.patient_id)}`}>
            {getInitials(patient.patient_name)}
          </div>
          <span className="text-sm font-medium text-gray-900">
            {patient.patient_name}
          </span>
        </div>
      </td>


      <td className="py-4 px-4 text-sm text-gray-900 font-medium">
        {patient.age}
      </td>


      <td className="py-4 px-4">
        <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-md ${getMedicalIssueColor(patient.medical_issue)}`}>
          {patient.medical_issue}
        </span>
      </td>


      <td className="py-4 px-4 text-sm text-gray-900">
        {patient.contact?.[0]?.address || (
          <span className="text-red-500 font-medium">N/A</span>
        )}
      </td>


      <td className="py-4 px-4 text-sm text-gray-900">
        {patient.contact?.[0]?.number || (
          <span className="text-red-500 font-medium">N/A</span>
        )}
      </td>


      <td className="py-4 px-4 text-sm text-gray-900">
        {patient.contact?.[0]?.email === 'N/A' ? (
          <span className="text-red-500 font-medium">N/A</span>
        ) : (
          patient.contact?.[0]?.email || (
            <span className="text-red-500 font-medium">N/A</span>
          )
        )}
      </td>
    </tr>
  );
};

export default PatientRow;