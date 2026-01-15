import { UsersUseCases } from "@/domain";
import { mutate } from "swr";

export const useDeleteUser = () => {
  const deleteUser = async (userId: number) => {
    try {
      // Удаляем пользователя
      await UsersUseCases.deleteUserUseCase(userId);
      
      // Инвалидируем кеш SWR для списка пользователей
      mutate('users');
      
      return { success: true };
    } catch (error) {
      console.error('Failed to delete user:', error);
      return { success: false, error };
    }
  };

  return { deleteUser };
};
