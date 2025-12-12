
import { Link } from "react-router-dom";

import { Mystore } from "../store";
import { useContext, useState } from "react";

const Homepage = () => {

    const {user, setUser} = useContext(Mystore);
    const [myuser, setMyuser] = useState({
        name: "",
        roll: ""
    });

    const addUser = (e) => {
        const {name, value} = e.target;

        setMyuser(prev => ({
            ...prev, [name]: value
        }))
    }

    const submitUser = (e) => {
        e.preventDefault();
        console.log(myuser);
        setUser(myuser);
    }

    console.log("user : ", user);

  return (
    <div>
        <Link to="/about">About</Link>
        <form onSubmit={submitUser}>
            Name: <input type="text" name="name" onChange={addUser} />
            Roll: <input type="text" name="roll" onChange={addUser}/>
            <input type="submit" />
        </form>
        <h1>Welcome to the Homepage</h1>
    </div>
  )
}

export default Homepage;
