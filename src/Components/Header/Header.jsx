import React from 'react';
import { NavLink } from 'react-router';
import Button from '../Button/Button';

function Header() {
    return (
        <>
            <div className='flex justify-around'>
                <ul className='flex gap-5 my-8'>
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
                    <li>
                        <NavLink to={'/items'}>Items</NavLink>
                    </li>
                </ul>

                <ul className='flex gap-5 my-8'>
                    <li>
                        <NavLink to={'/register'}>
                            <Button>{'Register'}</Button>
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to={'/login'}>
                            <Button className='!bg-amber-400'>{'Login'}</Button>
                        </NavLink>
                    </li>
                </ul>
            </div>
        </>
    );
}

export default Header;
