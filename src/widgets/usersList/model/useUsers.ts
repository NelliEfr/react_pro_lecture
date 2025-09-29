import { useCallback, useEffect, useMemo, useState } from "react";
import { User } from "entities/user/model/types";
import { useDeleteUserMutation, useGetUsersQuery } from "entities/user/api/usersApi";

export function useUsers() {
  // const [users, setUsers] = useState<User[]>([]);
  const [filter, setFilter] = useState("");

  const { data: users = [], isLoading, error } = useGetUsersQuery();
  const [ deleteUserMutation ] = useDeleteUserMutation();

//   useEffect(() => {
//     if (remoteUsers.length > 0 && users.length === 0) {
//    setUsers(remoteUsers);
//  }
// }, [remoteUsers, users.length]);


  // const deleteUser = useCallback((id: number) => {
  //   setUsers(prev => prev.filter(user => user.id !== id));
  // }, []);

  const deleteUser = useCallback(async (id: number) => {
    try {
      const res = await deleteUserMutation(id).unwrap();
      // res: { id: number, isDeleted: boolean, deletedOn?: string }
      console.groupCollapsed(`[DELETE] users/${id}`);
      console.log("Ответ сервера:", res);
      if (res.isDeleted) {
        console.log("Удаление симулировано. Время:", res.deletedOn);
      } else {
        console.warn("⚠️ Сервер не подтвердил isDeleted=true");
      }
      console.groupEnd();
    } catch (e) {
      console.error("Failed to delete user", e);
    }
  }, [deleteUserMutation]);
  
  
  const filteredUsers = useMemo(() => {
      return users.filter(user =>
      user.firstName.toLowerCase().includes(filter.toLowerCase())
    )
  }, [users, filter]);
  
  

  return {
    users: filteredUsers,
    count: filteredUsers.length,
    setFilter,
    deleteUser
  };
}