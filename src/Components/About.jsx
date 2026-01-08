import {useLocation} from 'react-router-dom'
function About(){

  const location=useLocation();
  const query=new URLSearchParams(location.search);
  const name=query.get("name");
  const age=query.get("age");
  const fav=query.get("fav");
  return(
    <div>
      <h2>About Section</h2>
      <h2>Name:{name}</h2>
      <h2>age:{age}</h2>
      <h2>Fav:{fav}</h2>
    </div>
  )
}
export default About;