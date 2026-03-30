import React, { useContext, useEffect, useState } from "react";
import useFetch from "../hooks/useFetch"; 
import useDebounce from "../hooks/useDebounce"; 
import { UserContext } from "../context/UserContext";
import { UserCard } from "../components/UserCard/UserCard";
import { UserForm } from "../components/UserForm/UserForm";
import "./UsersPage.css"; 

export const UsersPage = () => {
  const { users, setUsers, loading, setLoading, error, setError } = useContext(UserContext);
  const { data, loading: fetchLoading, error: fetchError } = useFetch("https://dummyjson.com/users");
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    if (data) setUsers(data.users);
    setLoading(fetchLoading);
    setError(fetchError);
  }, [data, fetchLoading, fetchError, setUsers, setLoading, setError]);

  const filteredUsers = users.filter((user) =>
    `${user.firstName} ${user.lastName}`.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  return (
    <div className="users-page">
      <UserForm />
      <input
        className="users-page_search"
        type="text"
        placeholder="Search users"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {loading && <p className="users-page_loading">Loading...</p>}
      {error && <p className="users-page_error">Error: {error}</p>}
      {!loading && filteredUsers.length === 0 && <p className="users-page_empty">No users found</p>}
      <div className="users-page_list">
        {filteredUsers.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
};

























































