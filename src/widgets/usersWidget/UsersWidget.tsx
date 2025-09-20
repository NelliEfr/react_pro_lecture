import UsersFilter from 'features/usersFilter/usersFilter';
import React from 'react'
import { useUsers } from 'widgets/usersList/model/useUsers';
import UsersList from 'widgets/usersList/ui/UsersList';

export default function UsersWidget() {

    const { users, count, setFilter, deleteUser } = useUsers();

  return (
    <div>
        <h2>Our users:</h2>
        <UsersFilter setFilter={setFilter} />
        <UsersList users={users} action={deleteUser} />
        <p>Total users: {count}</p>
    </div>
  )
}
