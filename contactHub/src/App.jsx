import React from 'react'
import Nav from './component/Nav'
import Contact from './component/Contact'
import AddButton from './component/AddButton'
import Form from './component/Form'
import { useState } from 'react'

const App = () => {

  let allUser = JSON.parse(localStorage.getItem('all-users')) || []
  const [users, setUsers] = useState(allUser);
  const [form, setForm] = useState(false);

  
  return (
    <main className=' w-full h-screen pb-3  '>
      <div className=' relative min-h-full flex flex-col justify-between m-auto w-sm bg-gray-200 rounded-xl'>


        <div className={form? 'opacity-35':''}>
          <Nav />
          <Contact users={users} setUsers={setUsers} />
          <AddButton form={form} setForm={setForm} />

        </div>
        {form && 
            <Form users={users} setUsers={setUsers} form={form} setForm={setForm} />
         } 
      </div>
    </main>

  )
}

export default App
