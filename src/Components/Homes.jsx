// //fetch api using get 
// import React, {useEffect,useState} from 'react'
// function Homes(){
//   const [post,setPost]=useState([]);

//   useEffect(()=>{
//     fetch("https://jsonplaceholder.typicode.com/posts")
//     .then(res=>res.json())
//     .then(res=>setPost(...post,res))
//   },[]);
//   return (
//     <div>
//       {post.map(item=>(<p>{item.title}</p>))}
//     </div>
//   )
// }
// export default Homes;

//Axios get request
// import React, { useEffect, useState } from "react";
// import axios from "axios";

// function Homes() {
//   const [posts, setPosts] = useState([]);

//   useEffect(() => {
//     axios
//       .get("https://jsonplaceholder.typicode.com/posts")
//       .then((response) => {
//         setPosts(response.data);
//       });
//   }, []);

//   return (
//     <div>
//       <h2>Posts (Axios)</h2>

//       {posts.map((post) => (
//         <p key={post.id}>{post.title}</p>
//       ))}
//     </div>
//   );
// }

// // export default Homes;
// import React, { useState } from "react";
// import axios from "axios";

// function Homes() {
//   const [title, setTitle] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     axios.post("https://jsonplaceholder.typicode.com/posts", {
//       title: title
//     })
//     .then((response) => {
//       console.log(response.data);
//       alert("Data submitted successfully");
//     });
//   };

//   return (
//     <div>
//       <h2>Add Post (Axios)</h2>
//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           placeholder="Enter title"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//         />
//         <br /><br />
//         <button type="submit">Submit</button>
//       </form>
//     </div>
//   );
// }
// export default Homes;
import React, { useState } from "react";

function App() {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // stop page reload

    fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: name
      })
    })
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        alert("Data posted successfully");
      });
  };

  return (
    <div>
      <h2>POST using Fetch API</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br /><br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;


