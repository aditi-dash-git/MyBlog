import React, {useState } from 'react'
import { Navigate } from 'react-router-dom'
import TiptapEditor from '../../components/Editor/TipTapEditor'
import './CreatePost.css'

const CreatePost = () => {
  const [title,setTitle] = useState('');
  const [summary,setSummary] =useState('');
  const [content,setContent]= useState('');
  const [files,setFiles]=useState('');
  const [redirect,setRedirect]=useState(false);
  // console.log(title);
  // useEffect(() => {
  //   console.log("Editor content:", content);
  // }, [content]);

  const token=localStorage.getItem('token');

  async function createNewPost(e){
    const data =new FormData();
    data.set('title',title)
    data.set('summary',summary)
    data.set('content',content)
    data.set('file',files[0])
    e.preventDefault();
    // console.log(files)
    const response= await fetch('http://localhost:4000/post',{
      method: 'POST',
      body: data,
      headers: {
        'Authorization': `Bearer ${token}`
      }

    })
    if(response.ok){
      setRedirect(true);
    }
    const result = await response.json();
    console.log(result);
  }
  if(redirect){
    alert('Post created successfully!')
    return <Navigate to={'/'}/>
  }
  return (
    <form onSubmit={createNewPost}>
      <input type="title" 
      placeholder='Title' 
      value={title} 
      onChange={(e)=> setTitle(e.target.value)}/>

      <input type="summary" 
      placeholder='Summary' 
      value={summary} 
      onChange={(e)=> setSummary(e.target.value)}/>

      <input type="file"
      // value={files}
      onChange={(e)=>setFiles(e.target.files)}
      />
        <TiptapEditor 
        value={content} 
        onChange={setContent}/>

        <button className='create-btn' style={{marginTop:'5px'}}>Create Post</button>

    </form>
  )
}

export default CreatePost
