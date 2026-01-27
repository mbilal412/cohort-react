import React, { Children } from 'react'
import { useState } from 'react'
import { useEffect } from 'react'

const Form = (props) => {

   

    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [image, setImage] = useState('');

    function closeForm() {
        props.setForm(false)
    }

    const changeName = (val) => {
        setName(val);
    }
    const changePhone = (val) => {
        setPhone(val);
    }
    const changeImage = (val) => {
        setImage(val);
    }
    const addUser = (e) => {
        e.preventDefault();

        props.setUsers([...props.users, { name, phone, image }])
        localStorage.setItem('all-users', JSON.stringify(props.users));
        
        setName('');
        setPhone('');
        setImage('');
        closeForm();
    }
    return (
        <div className='absolute top-1/2 -translate-y-1/2 rounded-3xl bg-gray-100 overflow-hidden'>
            {/* <div className='rounded-xl bg-gray-500 w-full h-full opacity-15 absolute -z-10 top-1/2 -translate-y-1/2 '>
            </div> */}
            <form onSubmit={(e) => { addUser(e) }} className='shadow-xl  p-3 '>
                <h2 className="text-xl mb-4">Add Contact</h2>
                <input onChange={(e) => {

                    changeName(e.target.value)
                }} id='name' value={name} type="text" placeholder="Name" className="border p-2 w-full mb-3 rounded-md" />
                <input onChange={(e) => {

                    changePhone(e.target.value)
                }} id='name' value={phone} type="text" placeholder="Phone" className="border p-2 w-full mb-3 rounded-md" />
                <input onChange={(e) => {

                    changeImage(e.target.value)
                }} id='name' value={image} type="text" placeholder="image link" className="border p-2 w-full mb-6 rounded-md" />
                <div className="flex justify-end gap-2">
                    <button onClick={closeForm} type="button" className="px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-400 cursor-pointer active:scale-95">Cancel</button>
                    <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer active:scale-95">Save</button>
                </div>
            </form>

        </div>
    )
}

export default Form
