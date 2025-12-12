
import { Link } from "react-router-dom";
import { Mystore } from "../store";
import { useContext } from "react";

const Aboutpage = () => {

    const {user} = useContext(Mystore);
    console.log(user);
    
  return (
    <div>
        <Link to='/user/1'>user1</Link>
        <Link to='/user/2'>user2</Link>
        <Link to='/user/3'>user3</Link>
        <Link to='/user/4'>user4</Link>
        <h1>Welcome to the Aboutpage</h1>
        <p>Name: {user.name}</p>
        <p>Roll: {user.roll}</p>
    </div>
  )
}

export default Aboutpage;
