import React from 'react'
const Contact = (props) => {

    const deleteUser = (index)=>{
        let copyUser = [...props.users]
        copyUser.splice(index, 1)
        props.setUsers(copyUser)
        localStorage.setItem('all-users', JSON.stringify(copyUser))
        
        
    }
    return (
        <div className='p-2 flex flex-col gap-3 '>
            {props.users.map((user, index) => {
                return <div key={index} className='flex justify-between items-center px-3 rounded-xl bg-gray-100 shadow-sm'>
                    <div className='flex gap-4 py-3'>

                        <div className='w-13 h-13 '>
                            <img className='w-full h-full object-cover object-center rounded-full' src={user.image} alt="" />
                        </div>
                        <div>
                            <h2 className='text-xl font-semibold'>{user.name}</h2>
                            <p>{user.phone}</p>
                        </div>
                    </div>
                    <div onClick={() => { deleteUser(index) }} className=''>
                        <i className="ri-delete-bin-4-fill inline-block text-2xl  pr-2 cursor-pointer text-red-500 hover:scale-115 transition-transform duration-200"></i>
                    </div>

                </div>
            })}


        </div>
    )
}

export default Contact
