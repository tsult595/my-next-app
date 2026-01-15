import useSWR from "swr";
import { UsersUseCases } from "../../domain";

export function useFetchUsers() {
  return useSWR('users', async () => UsersUseCases.fetchUsersUseCase());
}
