"use client";

import { useEffect, useState } from "react";
import { getUser } from "@/services/users";

interface UserType {
  _id?: string;
  name: string;
  email: string;
  role: string;
}

const UserPage = () => {
  const [users, setUsers] = useState<UserType[]>([]);

  const fetchData = async () => {
    const data = await getUser();
    setUsers(data.users || []);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <h1>Lista de usuarios</h1>
      {users.length === 0 ? (
        <p>Cargando usuarios...</p>
      ) : (
        <ul>
          {users.map((user) => (
            <li key={user._id || user.email}>
              {user.name} - {user.email} ({user.role})
            </li>
          ))}
        </ul>
      )}
    </>
  );
};

export default UserPage;
