import { User } from '@/types/UserTypes';

const API_URL = 'https://jsonplaceholder.typicode.com';

export const getAllUsersById = async (ids: number[]): Promise<User[]> => {
  // Проверка на пустой массив
  if (!ids || ids.length === 0) {
    return [];
  }

  try {
    const queryParams = ids.map(id => `id=${id}`).join('&');
    const response = await fetch(`${API_URL}/users?${queryParams}`, {
      next: { revalidate: 60 } // Кеш на 60 секунд (ISR в Next.js)
    });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch users by IDs: ${response.status} ${response.statusText}`);
    }
    
    const users: User[] = await response.json();
    return users;
  } catch (error) {
    console.error('Error fetching users by IDs:', error);
    throw error;
  } 
};