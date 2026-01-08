import {useState} from 'react'
import {Routes,Route,Link,Outlet} from 'react-router-dom'
function Ques1(){
  const [text,setText]=useState("");
  const [skills,setSkills]=useState([]);

  function skillHandling(event){
    if(event.target.checked){
      setSkills([...skills,event.target.value]);
    }
    else{
      skills.filter((item)=>item!=event.target.value);
    }
  }

  const [count,setcount]=useState(0);
  return(
    <div>
      <Link to='/home'>Home  </Link>
      <Link to='/about?name=Shubham&&age=20&&fav=Anaya'>About  </Link>
      <Link to='/contact'>Contact</Link>
      <h1>Hello</h1>
      <label htmlFor='name'>Name</label>
      <input value={text} onChange={(event)=>setText(event.target.value)} id='name' type='text'/><br/>
      <h1>{text}</h1>
      <button onClick={()=>setText("")}>Clear</button>
      <hr/>
      <h1>Select your Skills</h1>
      <input onChange={skillHandling} type='checkbox' value='DSA' id='dsa'/>
      <label htmlFor='dsa'>DSA</label><br/>
      <input onChange={skillHandling} type='checkbox' value='Frontent' id='frontend'/>
      <label htmlFor='frontend'>Frontent</label><br/>
      <input onChange={skillHandling} type='checkbox' value='Backend' id='backend'/>
      <label htmlFor='backend'>Backend</label><br/>
      <input onChange={skillHandling} type='checkbox' value='Networking' id='networking'/>
      <label htmlFor='networking'>Networking</label>
      <h2>{skills.toString()}</h2><br/><br/>

{/* COUNTER */}

      <h2>Counter</h2>
      <button onClick={()=>{setcount(count+1)}}>+</button>
      <button onClick={()=>{setcount(count-1)}}>-</button>
      <h1>{count}</h1>
      <hr/><hr/>
    </div>
  )
}
export default Ques1;