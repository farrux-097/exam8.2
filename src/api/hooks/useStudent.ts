import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../index";

export const useUsers = () => {
  const queryClient = useQueryClient();
  const getUsers = () =>
    useQuery({
      queryKey: ["exam8"],
      queryFn: () => api.get("exam8").then((res) => res.data),
    });

    const deleteStudent = useMutation<any,any,{id:string}>({
    mutationFn: ({id}) => api.delete(`exam8/${id}`),
        onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["exam8"] });
    },
  });

  return { getUsers,deleteStudent };
};
