'use client';
import useSWR from 'swr';
import { User } from '@/types/UserTypes';

interface UserModalProps {
  onClose: () => void;
}

const UserModal = ({ onClose }: UserModalProps) => {
  const { data: user } = useSWR<User | null>('selectedUser'); 
  
  const handleContentClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  if (!user) return null;

  return (
    <div 
      onClick={handleContentClick}
      className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full mx-4 overflow-hidden"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-4 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">User Details</h2>
        <button
          onClick={onClose}
          className="text-white hover:bg-white/20 rounded-full p-2 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        {/* Avatar */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white text-3xl font-bold">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-800">{user.name}</h3>
            <p className="text-gray-500">@{user.username}</p>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Email */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-500 mb-1">Email</p>
            <p className="text-gray-800 font-medium">{user.email}</p>
          </div>

          {/* Phone */}
          {user.email && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-500 mb-1">Phone</p>
              <p className="text-gray-800 font-medium">{user.email}</p>
            </div>
          )}

          {/* Website */}
          {user.name && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-500 mb-1">Website</p>
              <a 
                href={`https://${user.website}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-500 hover:underline font-medium"
              >
                {user.name}
              </a>
            </div>
          )}

     
        </div>

        {/* Address */}
       
      </div>

      {/* Footer */}
      <div className="bg-gray-50 px-6 py-4 flex justify-end gap-3">
        <button
          onClick={onClose}
          className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
        >
          Close
        </button>
        <button
          onClick={() => console.log('Edit user:', user.id)}
          className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
        >
          Edit User
        </button>
      </div>
    </div>
  );
};

export default UserModal;