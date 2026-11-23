import { createContext, useState } from "react";

export const userContext = createContext();

export const UserProvider = ({children}) =>
{
    const[userdata,setuserdata] = useState({});
    return(
          <userContext.Provider value={{userdata,setuserdata}}>
            {children}
          </userContext.Provider>
    )
}