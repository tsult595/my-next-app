import useSWR from "swr";
import { UsersUseCases } from "../../domain";

export function useFetchUsersById(id: string) {
  return useSWR(`users/${id}`, async () => UsersUseCases.fetchUsersUseCaseById(id));
}