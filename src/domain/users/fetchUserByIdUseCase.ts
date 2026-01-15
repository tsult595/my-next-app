import { UserRepository } from "../../data";

export const fetchUserByIdUseCase = async (id: string) => {
  return UserRepository.getUserById(Number(id));
}