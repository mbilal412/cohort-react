import React from 'react'

const AddButton = (props) => {
    function showForm (){
        props.setForm(true)
    }
    
    return (
        <div onClick={showForm} className='bg-green-400 absolute bottom-2 right-2 h-9 w-9 flex justify-center items-center rounded-lg cursor-pointer active:scale-95'
        >
            <i className="font-bold ri-add-large-line "></i>
        </div>
    )
}

export default AddButton
