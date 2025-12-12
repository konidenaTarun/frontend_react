
import { useParams } from "react-router-dom";

const UserPage = () => {

    const {id} = useParams();
    console.log(id);

    if(id == 1){
        return <h1>user 1</h1>
    }else if(id == 2){
        return <h1>user 2</h1>
    }else if(id == 3){
        return <h1>user 3</h1>
    }
    
  return (
    <div>
        <h1>user 4</h1>
    </div>
  )
}

export default UserPage;

