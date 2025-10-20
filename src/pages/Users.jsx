import React from 'react';
import { useGetUsersQuery } from '../redux/features/users/userApi';

const Users = () => {
    const { data: users = [], error, isLoading } = useGetUsersQuery();
    console.log(users);

    if (isLoading) return <div>Loading...</div>



    return (
        <div className='grid grid-cols-1 md:grid-cols-4 gap-2'>
            {
                users.map(user => (
                    <div className='shadow-md rounded p-2 mb-5' key={user.id}>
                        <img src="https://www.google.com/imgres?q=avatar%20profile&imgurl=https%3A%2F%2Fwww.shareicon.net%2Fdata%2F512x512%2F2016%2F07%2F26%2F802043_man_512x512.png&imgrefurl=https%3A%2F%2Fwww.shareicon.net%2Fman-user-profile-avatar-social-802043&docid=q_eu3yMzNxIQCM&tbnid=VBmf97FIESNqhM&vet=12ahUKEwiD0rvCrrCQAxU9oGMGHeZrEH84ChAzegQINRAA..i&w=512&h=512&hcb=2&ved=2ahUKEwiD0rvCrrCQAxU9oGMGHeZrEH84ChAzegQINRAA" alt="img" />
                        <h2>Name: {user.name}</h2>
                        <h2>Email: {user.email}</h2>
                        <h2>City: {user.city}</h2>
                        <div className='flex justify-between my-2'>
                            <button className='bg-green-500 px-2 py-1 rounded text-white cursor-pointer'>Update</button>
                            <button className='bg-red-500 px-2 py-1 rounded text-white cursor-pointer'>Delete</button>
                        </div>
                    </div>
                ))
            }
        </div>
    );
};

export default Users;