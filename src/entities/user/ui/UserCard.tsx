import React from 'react'
import { User } from '../model/types'
import styles from "./UserCard.module.css";
import { Button } from 'shared/button/ui/Button';

type Props = {
    user: User;
    action: (id: number) => void;
  };
  
  function UserCardComponent({ user, action }: Props) {
    return (
      <div className={styles.card}>
        <p>{user.firstName}</p> 
        <p>{user.age} y.o.</p>
        <Button onClick={() => action(user.id)} color="danger">
            Delete
        </Button>
      </div>
    );
  }


  export const UserCard = React.memo(UserCardComponent);