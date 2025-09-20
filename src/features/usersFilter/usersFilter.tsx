import React from 'react'
import styles from './usersFilter.module.css'

type Props = {
    setFilter: (value: string) => void
}

export default function UsersFilter({ setFilter }: Props) {
  return (
    <input
        type="text"
        placeholder="Filter by name..."
        onChange={(e) => setFilter(e.target.value)}
        className={styles.input}
    />
  )
}
