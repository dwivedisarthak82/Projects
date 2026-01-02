import React, { useEffect } from 'react'
import Task from './task';
import { useState } from 'react'
const Home = () => {
  const intialArray= localStorage.getItem("tasks")
  ? JSON.parse(localStorage.getItem("tasks"))
  : [];
  const [tasks,settasks] = useState(intialArray);// use this bracket because we need to store multiple value in array and when we refresh the browser data from task not removed fro them 
  const [title,setTitle] = useState("");
  const [description,setDescription] = useState("")
  
  const submitHandler =(e) =>{
    e.preventDefault();// it help when we write nothing and the browser refresh so we needed to stop it during that time

    settasks([...tasks,{title,description}])
    setTitle("")
    setDescription("")
  };
  const deleteTask = (index) =>{                   // filtered the deleted task and updated the array in the task area
    const filteredArr =tasks.filter((val,i)=>{
      return i !==index
    });
    settasks(filteredArr);
  }
  useEffect(() => {
     localStorage.setItem("tasks",JSON.stringify(tasks));
  }, [tasks]);
  return (
    <div className='container' >
        <h1>Daily Goals</h1>
        <form onSubmit={submitHandler}>
        <input 
        type ='text' 
        placeholder='Title' 
        value={title} 
        onChange={(e)=>setTitle(e.target.value)} />
        <textarea 
        placeholder='description' 
        value={description} 
        onChange={(e)=>setDescription(e.target.value)} />
        <button type="submit">ADD</button>
    </form>
    {tasks.map((item,index)=>(
      <Task
      key={index}
      title={item.title}
      description={item.description}
      deleteTask={deleteTask}
      index={index}
      />
      
    ))}

    </div>
  );
};

export default Home