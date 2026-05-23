import React from 'react'

import UsersList from "../components/UsersList.jsx";

const Users = () => {
    const USERS = [
        {
            id: "u1",
            name: "Jignesh",
            image: "https://media.sproutsocial.com/uploads/2017/02/10x-featured-social-media-image-size.png",
            place: 3
        }
    ]; //dummy data
    return (
        <UsersList items={USERS} />
    );
};

export default Users;