import React, { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom'

const Profile = () => {
    const auth = localStorage.getItem('user');

    return (
        <div className="profile-details">
           <div>Name : { JSON.parse(auth).name}</div>
           <div>Email : { JSON.parse(auth).email}</div>
        </div>
    )
}
export default Profile