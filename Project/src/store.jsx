
import { createContext, useState } from "react";

export const Mystore = createContext();

const Myprovider = ({children}) => {

    const [user, setUser] = useState("eren");

    return <Mystore.Provider value={{user, setUser}}>
        {children}
    </Mystore.Provider>
};

export default Myprovider;

