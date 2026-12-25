import React, { useState } from 'react'

const App = () => {
  const [Title, setTitle] = useState('')
  const [Details, setDetails] = useState('')
  const [Task, setTask] = useState([])
  const submitHandler = (e) => {
      e.preventDefault();
      const newTask = [...Task]
      newTask.push({ Title, Details });
      setTask(newTask);
      setDetails('');
      setTitle('');
    }
    const DeleteNote = (idx)=>{
      const copyNote=[...Task]
        copyNote.splice(idx,1)
        setTask(copyNote)
    }
  return (
     
    <div className='h-screen lg:flex bg-black text-white'>
      <form onSubmit={(e)=>{
        submitHandler(e)}} className='flex  lg:w-1/2 flex-col gap-4 items-start p-10'>

          <h1 className='text-3xl font-bold'>Add Notes</h1>
          <input
        type="text"
         placeholder="Enter Notes Heading"
         className='px-5 w-full font-medium py-2 border-2 outline-none rounded '
         value={Title}
         onChange={(e) => setTitle(e.target.value)}
         /> 
        <textarea 
        placeholder="Enter Notes Details"
        className='px-5 w-full font-medium h-20 py-2 border-2 outline-none rounded '
        value={Details}
        onChange={(e) => setDetails(e.target.value)}
        />
        
        <button className='bg-white text-black px-5 w-full font-medium outline-none py-2 border-2 rounded '>Add Note</button>
          
      </form>
      <div className=' lg:w-1/2 lg:border-l-2'> 
      <h1 className='text-3xl font-bold p-10'>Recent Notes</h1>
       
      <div className='flex gap-5 p-10 h-[90%] items-start justify-start overflow-hidden flex-wrap'>
         {Task.map((elem, idx) => {
          return (
                <div key={idx} className=" flex justify-between flex-col items-start relative h-52 w-40 bg-cover rounded-xl text-black pt-9 pb-4 px-4 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]">
              <div>    
              <h1 className=' leading-tight text-lg font-bold'>{elem.Title}</h1>
              <p className='mt-5 leading-tight text-sm font-medium text-gray-500 '>{elem.Details}</p>
              </div>
              <button onClick={() =>{
                DeleteNote(idx)
              }} className='w-full bg-red-500 active:scale-95 cursor-pointer py-1 rounded text-xs font-bold text-white'>Delete</button>
            </div>
          )
         })}
         
</div>
      </div>
    </div>
  )
}

export default App
