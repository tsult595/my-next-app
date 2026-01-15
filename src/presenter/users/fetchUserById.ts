import useSWR from "swr";
import { UsersUseCases } from "../../domain";

export function useFetchUserById(id: string) {
  return useSWR(`users/${id}`, async () => UsersUseCases.fetchUserByIdUseCase(id));
}