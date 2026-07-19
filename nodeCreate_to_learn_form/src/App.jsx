import React, { useState } from "react";

function App() {

  const [title, setTitle] = useState('')
  const[detail,setDetail] = useState('')
  const [task, setTask] = useState([])

 const submithandler = (e) => {
  e.preventDefault();
  let copyTask= [...task]
  console.log(title)
  copyTask.push({title,detail})
  setTask(copyTask)
  console.log(task)
  setDetail('');
  setTitle('');
  
};

let DeleteNote=(index)=>{
  let copytask=[...task]
  copytask.splice(index,1)
  setTask(copytask)


}


  return (
    <div className="bg-black lg:flex h-screen">
      {/* Left Side */}
      <form
        onSubmit={submithandler}
        className="w-full lg:w-1/2 h-full flex flex-col gap-4 p-10 bg-amber-300"
      >
        <h1 className="text-white font-bold text-3xl">Add Notes</h1>
        {/* heading tite */}

        <input
          className="px-5 py-2 w-full border-2 rounded-2xl outline-none text-blue-500 placeholder:text-blue-500 font-medium"
          type="text"
          placeholder="Enter Notes Heading"
          value={title} onChange={(e)=>{
            setTitle(e.target.value)

          }}
        />

        {/* detailed input */}

        <textarea
          className="px-5 py-3 h-32 w-full border-2 items-start rounded-2xl outline-none resize-none text-blue-500 placeholder:text-blue-500 font-medium"
          placeholder="Enter Notes Detail "value={detail}  onChange={(e) => setDetail(e.target.value)}
        ></textarea>

        <button
          type="submit"
          className="bg-blue-300 active:bg-gray-200 text-black py-3 rounded-xl font-semibold hover:bg-blue-400 duration-200"
        >
          Add Note
        </button>
      </form>

      {/* Right Side */}
      <div className="w-full lg:w-1/2 h-full bg-gray-600 p-10">
        <h1 className="text-white font-bold text-3xl mb-5">My Notes</h1>

        <div className="flex-1 h-full flex flex-wrap gap-5 overflow-y-auto no-scrollbar ">
          {task.map((ele ,index)=>(
            <div key={index} className="w-40 py-6 px-4 h-52 bg-[url('https://plus.unsplash.com/premium_photo-1727363542746-e26716fc5e16?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] bg-white rounded-3xl flex  items-center flex-col justify-between text-red-950">
              <div><h3 className="leading-tight  font-bold  ">{ele.title}</h3>
              <p className="my-4 mx-2">{ele.detail}</p></div>
              <button onClick={()=>{
               DeleteNote(index)
              }} className="w-full rounded-2xl bg-amber-400 test-white font-bold p-2">Delete</button>

            </div>
          ))}
          
         
          
        </div>
      </div>
    </div>
  );
}

export default App;