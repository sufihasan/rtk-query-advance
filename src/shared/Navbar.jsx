import React from 'react';
import { Link } from 'react-router';

const Navbar = () => {
    return (
        <div className='py-5 bg-gray-200'>
            <ul className='flex justify-center gap-10'>
                <li className='hover:text-blue-500 cursor-pointer'><Link to='/'>Home</Link></li>
                <li className='hover:text-blue-500 cursor-pointer'><Link to='/users'>Users</Link></li>
                <li className='hover:text-blue-500 cursor-pointer'><Link to='/addUsers'>Add Users</Link></li>
                <li className='hover:text-blue-500 cursor-pointer'><Link to='/editUsers'>Edit Users</Link></li>
            </ul>
        </div>
    );
};

export default Navbar;