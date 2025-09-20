import React from 'react'
import { User } from '../model/types'
import styles from "./UserCard.module.css";
import { Button } from 'shared/button/ui/Button';

type Props = {
    user: User;
    action: (id: number) => void;
  };
  
  export function UserCard({ user, action }: Props) {
    return (
      <div className={styles.card}>
        <p>{user.name}</p> 
        <p>{user.age} y.o.</p>
        <Button onClick={() => action(user.id)} color="danger">
            Delete
        </Button>
      </div>
    );
  }
