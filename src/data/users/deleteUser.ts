

const API_URL = 'https://jsonplaceholder.typicode.com';

export const deleteUser = async (id: number): Promise<void> => {
  try {
    const response = await fetch(`${API_URL}/users/${id}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      throw new Error(`Failed to delete user: ${response.status}`);
    }
    
    // JSONPlaceholder возвращает пустой объект при успехе
  } catch (error) {
    console.error('Error deleting user:', error);
    throw error;
  }
};
