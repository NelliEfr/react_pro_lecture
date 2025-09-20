import { useState } from "react";
import { User } from "entities/user/model/types";

const initialUsers: User[] = [
  { id: 1, name: "Alice", age: 22 },
  { id: 2, name: "Bob", age: 30 },
  { id: 3, name: "Charlie", age: 25 },
  { id: 4, name: "David", age: 27 },
];

export function useUsers() {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [filter, setFilter] = useState("");

  const deleteUser = (id: number) => {
    setUsers(users.filter(user => user.id !== id));
  };

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(filter.toLowerCase())
  );

  return {
    users: filteredUsers,
    count: filteredUsers.length,
    setFilter,
    deleteUser
  };
}