import { UserRepository } from "../../data";
import { User } from "@/types/UserTypes";

// Загрузка нескольких пользователей по массиву ID
export const fetchUsersUseCaseById = async (ids: number[]): Promise<User[]> => {
  if (!ids || ids.length === 0) return [];
  
  return UserRepository.getAllUsersById(ids);
}