import { createUserWithEmailAndPassword } from 'firebase/auth';
import React, { useState } from 'react';
import { auth } from '../../Firebase/firebase.init';

function Register() {
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const [showPassword, setShowPassword] = useState(false);

    const handleTogglePassword = (e) => {
        e.preventDefault();
        setShowPassword(!showPassword);
    };

    const passwordPattern = /^(?=.*\d).{6,}$/;

    function handleRegister(event) {
        event.preventDefault();
        const email = event.target.email.value;
        const pass = event.target.password.value;
        const terms = event.target.terms.checked;
        console.log('clicked', email, pass, terms);

        //Reset Error
        setError('');
        setSuccess(false);

        createUserWithEmailAndPassword(auth, email, pass)
            .then((result) => {
                console.log('After creation of a new user', result.user);
                setSuccess(true);
            })
            .catch((error) => {
                setError(error.message);
                console.log(error.message);
            });

        if (!passwordPattern.test(pass)) {
            console.log('password didnt match');
            setError('Password must have to be 6 character longer');
            return;
        }
    }

    return (
        <div className='flex min-h-full flex-col justify-center px-6 py-12 lg:px-8'>
            <div className='sm:mx-auto sm:w-full sm:max-w-sm'>
                <img
                    src='https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500'
                    alt='Your Company'
                    className='mx-auto h-10 w-auto'
                />
                <h2 className='mt-10 text-center text-2xl/9 font-bold tracking-tight text-black'>Register an account</h2>
            </div>

            <div className='mt-10 sm:mx-auto sm:w-full sm:max-w-sm'>
                <form
                    onSubmit={handleRegister}
                    className='space-y-6'>
                    <div>
                        <label className='block text-sm/6 font-medium text-black'>Email address</label>
                        <div className='mt-2'>
                            <input
                                id='email'
                                type='email'
                                name='email'
                                autoComplete='username'
                                required
                                className='border block w-full rounded-md bg-white/5 px-3 py-1.5 text-base test-black outline-1 -outline-offset-1 outline-white/10 placeholder:test-black-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6'
                            />
                        </div>
                    </div>

                    <div>
                        <div className='flex items-center justify-between'>
                            <label className='block text-sm/6 font-medium test-black-100'>Password</label>
                            {/* <div className='text-sm'>
                                <a
                                    href='#'
                                    className='font-semibold text-indigo-400 hover:text-indigo-300'>
                                    Forgot password?
                                </a>
                            </div> */}
                        </div>
                        <div className='mt-2 relative'>
                            <input
                                id='password'
                                autoComplete='current-password'
                                type={showPassword ? 'text' : 'password'}
                                name='password'
                                required
                                className=' border block w-full rounded-md bg-white/5 px-3 py-1.5 text-base test-black outline-1 -outline-offset-1 outline-white/10 placeholder:test-black-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6'
                            />
                            <button
                                onClick={handleTogglePassword}
                                className='absolute top-2 right-4'>
                                <img
                                    className='w-6 cursor-pointer'
                                    src='./visibility.png'
                                    alt=''
                                />
                            </button>
                        </div>
                        <div>
                            <label>
                                <input
                                    type='checkbox'
                                    name='terms'
                                    className='my-6'
                                />
                                Accept our terms and condition
                            </label>
                        </div>
                    </div>

                    <div>
                        <button
                            type='submit'
                            className='flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold test-black hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500'>
                            Register
                        </button>
                    </div>
                </form>
                {error && <p className='text-red-600 text-center py-3'>{error}</p>}
                {success && <p className='text-green-600 text-center py-3'>{'Account Created Successfully'}</p>}
                <p className='mt-10 text-center text-sm/6 test-black-400'>
                    Not a member?
                    <a
                        href='#'
                        className='font-semibold text-indigo-400 hover:text-indigo-300'>
                        Start a 14 day free trial
                    </a>
                </p>
            </div>
        </div>
    );
}

export default Register;
