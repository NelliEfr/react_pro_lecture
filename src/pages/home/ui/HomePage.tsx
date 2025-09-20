import React from 'react'
import styles from "./HomePage.module.css";
import UsersWidget from 'widgets/usersWidget/UsersWidget';


export default function HomePage() {
  return (
    <div className={styles.page}>
        <h1>This is our HomePage</h1>
        <UsersWidget />
    </div>
  )
}
