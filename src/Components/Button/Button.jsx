import React from 'react';

function Button({ children, className = '', ...props }) {
    return (
        <button
            className={`px-4 py-2 rounded-md font-semibold bg-violet-300 text-black hover:bg-blue-400 transition cursor-pointer ${className}`}
            {...props}>
            {children}
        </button>
    );
}

export default Button;
