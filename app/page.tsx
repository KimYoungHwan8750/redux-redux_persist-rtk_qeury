"use client";

import { useGetUserQuery, useLazyGetUserQuery } from "./api";
import { useAppSelector } from "./stores/store";
import styles from "./test.module.css";

export default function Home() {
  const user = useAppSelector((state) => state.user);
  const [trigger, { data, isLoading }] = useLazyGetUserQuery();

  return (
    <div>
      { user.name }
      { user.age }
      <button onClick={()=>{trigger(1)}}>전송</button>
      <p className={styles.test}>test</p>
    </div>
  );
}
