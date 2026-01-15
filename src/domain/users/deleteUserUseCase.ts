import { UserRepository } from "../../data";

export const deleteUserUseCase = async (id: number): Promise<void> => {
  return UserRepository.deleteUser(id);
};
