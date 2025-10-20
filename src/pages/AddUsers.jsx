import React from 'react';
import { useForm } from "react-hook-form"; // import react hook form
import { useAddUserMutation } from '../redux/features/users/userApi';
import { useNavigate } from 'react-router';


const AddUsers = () => {
    const { register, handleSubmit, watch, formState: { errors } } = useForm(); // destructure
    const [addUser] = useAddUserMutation();
    const navigate = useNavigate();

    const onSubmit = async (data) => {
        try {
            await addUser({ ...data, isActive: false })
            alert(`User ${data.name} added successfully`);
            navigate('/users');
        } catch (error) {
            console.error("Error creating when creating new user", error)
        }
    }

    return (
        <div className='shadow-sm rounded-lg p-4 mt-5 max-w-lg mx-auto'>
            <h1 className='text-center mb-5'>Add New User</h1>
            <form onSubmit={handleSubmit(onSubmit)} className='space-y-3'>
                <div className=''>
                    <label >Name: </label>
                    <input {...register("name")} type="text" placeholder='Enter your name'
                        className='p-2 border focus:outline-none ml-3' />
                </div>
                <div className=''>
                    <label >Email: </label>
                    <input {...register("email")} type="email" placeholder='Enter your email'
                        className='p-2 border focus:outline-none ml-3' />
                </div>
                <div className=''>
                    <label >Age: </label>
                    <input {...register("age")} type="text" placeholder='Enter your age'
                        className='p-2 border focus:outline-none ml-3' />
                </div>
                <div className=''>
                    <label >Gender: </label>
                    <input {...register("gender")} type="text" placeholder='Enter your gender'
                        className='p-2 border focus:outline-none ml-3' />
                </div>
                <div className=''>
                    <label >City: </label>
                    <input {...register("city")} type="text" placeholder='Enter your city'
                        className='p-2 border focus:outline-none ml-3' />
                </div>
                {/* <div className=''>
                    <label >Active Status: </label>
                    <input {...register("isActive")} type="text" placeholder='Enter active status'
                        className='p-2 border focus:outline-none ml-3' />
                </div> */}
                <button className='px-4 py-2 bg-blue-500 text-white rounded'>Add New User</button>
            </form>
        </div>
    );
};

export default AddUsers;