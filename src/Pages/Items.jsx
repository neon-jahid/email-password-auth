import React, { useState } from 'react';
import Button from '../Components/Button/Button';

function Items() {
    const [input, setInput] = useState('');
    const [items, setItems] = useState([]);

    const handleAdditem = () => {
        if (input.length > 0) {
            const newItems = [...items, input];
            setItems(newItems);
        }
        setInput('');
    };

    return (
        <div>
            <div className='flex justify-center gap-2'>
                <input
                    onChange={(e) => setInput(e.target.value)}
                    placeholder='Add item'
                    type='text'
                    value={input}
                    className='border py-2 rounded-md'
                />
                <button onClick={handleAdditem}> Add item</button>
            </div>
            <div className='flex justify-center my-4'>
                <ul>
                    {items.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default Items;
