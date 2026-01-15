// src/data/users/getUserById.ts
import { User } from '@/types/UserTypes';

const API_URL = 'https://jsonplaceholder.typicode.com';

export const getUserById = async (id: number): Promise<User | null> => {
  try {
    const response = await fetch(`${API_URL}/users/${id}`, {
      next: { revalidate: 60 }
    });
    
    if (response.status === 404) return null;
    if (!response.ok) throw new Error(`Failed: ${response.status}`);
    
    return response.json();
  } catch (error) {
    console.error('Error fetching user by ID:', error);
    throw error;
  }
};