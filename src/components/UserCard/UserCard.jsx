import React from "react";
import "./UserCard.css"; 

export const UserCard = ({ user }) => (
  <div className="user-card">
    <img className="user-card_image" src={user.image} alt={`${user.firstName} ${user.lastName}`} />
    <div className="user-card_info">
      <h3 className="user-card_name">{user.firstName} {user.lastName}</h3>
      <p className="user-card_age">Age: {user.age}</p>
      <p className="user-card_email">Email: {user.email}</p>
    </div>
  </div>
);