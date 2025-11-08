import React, { useState } from 'react'

function App() {

  const [name, setName] = useState('')

  const submitHandler = (e) => {
    e.preventDefault()
    console.log('submitted by:', name)
    setName('')
  }
  return (
    <div>
      <form onSubmit={(e) => {
        submitHandler(e)
      }}>
        <div className='items'>
          <input value={name} onChange={(e) => {
            setName(e.target.value)
          }} type='text' placeholder='Enter your name' />
          <button>Submit</button>
        </div>
      </form>
    </div>
  )
}

export default App