import { Box, Button, TextField } from '@mui/material'
import React, { useEffect, useState } from 'react'
import Item from './Item'
import { Base_url } from './Config';
import axios from 'axios';
import AddModal from './AddModal';
import EditModal from './EditModal';

export default function Crud() {
const [search, setSearch]=useState("");
const [todos, setTodos]=useState([])
const [open, setOpen]=useState(false)
const [openEdit, setOpenEdit] =useState(false)
const [name, setName]=useState("")
const [desc, setDesc]=useState("")
const [file,setFile]=useState("")

const [nameEdit, setNameEdit]=useState("")
const [descEdit, setDescEdit]=useState("")
const [fileEdit, setFileEdit]= useState('')
const [idx, setIdx]=useState(null)


async function getTodos(search) {
    try {
        const { data} = await axios.get(`${Base_url}?query=${search}`);
        setTodos(data.data)
    } catch (error) {
        console.error(error)
    }
    
}

async function deleteTodo(id) {
    try {
        await axios.delete(`${Base_url}?id=${id}`);
        getTodos();
    } catch (error) {
        console.error(error)
    }
    
}

async function postTodo() {
    let formData = new FormData();
    formData.append("Name", name)
    formData.append("Description", desc);
    formData.append("Images", file);
    try {
        await axios.post(Base_url, formData)
        getTodos()
        setOpen(false)
    } catch (error) {
        console.error(error);
    }
    
}

function handleOpenEdit(todo){
    setIdx(todo.id);
    setNameEdit(todo.name)
    setDescEdit(todo.description);
    setOpenEdit(true);
}

async function putTodo() {
    let update={
        id:idx,
        Name:nameEdit,
        Description:descEdit
    }
    try {
        await axios.put(Base_url, update)
        getTodos();
        setOpenEdit(false);
    } catch (error) {
        console.error(error)
    }
}


useEffect(()=>{
    getTodos(search);
}, [search]);

  return (
    <div>
        <div className='ml-[150px] '>
            <div className='flex gap-5'>
             <Button sx={{
                width:'100px',
                height:'60px',
                backgroundColor:'#5C8EE5',
                color:'white'
             }} onClick={()=>setOpen(true)}>Add</Button>
     <TextField sx={{ backgroundColor:'white'}}
     value={search}
     onChange={({target})=>setSearch(target.value) }
     /> 
            </div>


      <AddModal
      name={name}
      setName={setName}
      desc={desc}
      setDesc={setDesc}
      file={file}
      setFile={setFile}
      open={open}
      setOpen={setOpen}
      addUser={postTodo}
      />   

<EditModal
nameEdit={nameEdit}
setNameEdit={setNameEdit}
descEdit={descEdit}
setDescEdit={setDescEdit}
fileEdit={fileEdit}
setFileEdit={setFileEdit}
openEdit={openEdit}
setOpenEdit={setOpenEdit}
handleOpenEdit={putTodo}
/>
<Box
component={"div"}
sx={{
    display:'flex',
    flexWrap:'wrap',
    gap:2,
    justifyContent:'space-around',
    padding:'20px'
}}
>
    {todos.map((todo)=>(
       <Item 
       key={todo.id}
       item={todo}
       omDelete={()=>deleteTodo(todo.id)}
       onEdit={()=>handleOpenEdit(todo)}
       />
    ))}
</Box>
        </div>
      

    </div>
  )
}
