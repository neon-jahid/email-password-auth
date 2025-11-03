import React from 'react';
import { NavLink } from 'react-router';

function Footer() {
    return (
        <div>
            <ul className='flex gap-5 my-8 justify-center'>
                <li>
                    <NavLink to={'/'}>Home</NavLink>
                </li>
                <li>
                    <NavLink to={'/about'}>About</NavLink>
                </li>
                <li>
                    <NavLink to={'/contact'}>Contact</NavLink>
                </li>
                <li>
                    <NavLink to={'/products'}>Products</NavLink>
                </li>
            </ul>
        </div>
    );
}

export default Footer;
