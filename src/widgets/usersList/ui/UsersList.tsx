import { UserCard } from "entities/user/ui/UserCard";
import styles from "./UsersList.module.css";
import { useUsers } from "../model/useUsers";
import UsersFilter from "features/usersFilter/usersFilter";


export default function UsersList() {
  const { users, count, setFilter, deleteUser } = useUsers();

  return (
    <div>
        <UsersFilter setFilter={setFilter} />
        <div className={styles.users}>
        {users.map(user => (
          <UserCard key={user.id} user={user} action={deleteUser} />
        ))}
      </div>
      <p>Total users: {count}</p>
    </div>
    
  );
}