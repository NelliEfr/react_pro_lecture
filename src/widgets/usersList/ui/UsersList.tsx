import { UserCard } from "entities/user/ui/UserCard";
import { User } from "entities/user/model/types";
import styles from "./UsersList.module.css";

type Props = {
  users: User[];
  action: (id: number) => void;
};

export default function UsersList({ users, action }: Props) {
  return (
    <div className={styles.users}>
      {users.map(user => (
        <UserCard key={user.id} user={user} action={action} />
      ))}
    </div>
  );
}