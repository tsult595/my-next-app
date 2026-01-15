'use client';

import { UserPresenter } from '..';
import { User } from '@/types/UserTypes';
import useSWR from 'swr';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import UserModal from '@/presenter/modals/UserModal';

export default function HomePageUserCards() {
  const router = useRouter();
  const { data, error, isLoading, mutate: refetchUsers } = UserPresenter.useFetchUsers();
  const { deleteUser } = UserPresenter.useDeleteUser();
  const { mutate: setSelectedUser } = useSWR<User | null>('selectedUser', null, { fallbackData: null });
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);

  const openModal = (user: User) => {
    setSelectedUser(user);
    setIsUserModalOpen(true);
  };

  const closeUserModal = () => {
    setIsUserModalOpen(false);
    setSelectedUser(null);
  };

  const handleDelete = async (userId: number, userName: string , email: string) => {
    if (!confirm(`Удалить пользователя ${userName} ${email}?`)) return;
    
    try {
      // Удаляем через presenter
      const result = await deleteUser(userId);
      
      if (result.success) {
        // Обновляем данные - удаляем из списка
        const updatedUsers = data?.filter(u => u.id !== userId);
        refetchUsers(updatedUsers, false);
      } else {
        alert('Не удалось удалить пользователя');
      }
    } catch (error) {
      console.error('Delete error:', error);
      alert('Ошибка при удалении');
    }
  };

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="text-red-600 text-center text-lg">
          Failed to load users: {error.message}
        </div>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-8 py-8">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">Loading...</h1>
        <div className="flex justify-center items-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    )
  }

  return (
    <>
    <div className="max-w-7xl mx-auto px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-0">
          Next.js + SWR + Tailwind
        </h1>
        <button 
          onClick={() => refetchUsers()}
          className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
        >
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data?.map((user) => (
          <div 
            key={user.id} 
            onClick={() => openModal(user)} 
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer border border-gray-200"
          >
            <div className='flex justify-between mb-2'>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete(user.id, user.name , user.email);
                }}
                className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
              >
                delete
              </button>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  router.push(`/users/${user.id}`);
                }}
                className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                see details
              </button> 
            </div>
            <h2 className="text-xl font-bold mb-2 text-gray-800">{user.name}</h2>
            <p className="text-gray-600 mb-1">@{user.username}</p>
            <p className="text-sm text-gray-500">{user.email}</p>
          </div>
        ))}
      </div>
    </div>
    
    {isUserModalOpen && (
      <div 
        className="fixed inset-0 bg-black/80 flex justify-center items-center z-[1000]"
        onClick={closeUserModal}
      >
        <UserModal onClose={closeUserModal} />
      </div>
    )}
    </>
  )
}