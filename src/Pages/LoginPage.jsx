    import React from 'react';
    import {useState} from 'react'
    import { useNavigate } from 'react-router-dom';
    import {useContext} from 'react'
    import { userContext } from '../Context/UserContext';

    export const LoginPage = () => {
        const { userdata, setuserdata } = useContext(userContext);
        
        const [Logindata, setLogindata] = useState({UserName:"",Password:""});
        const navigate = useNavigate();
        const onchangehandler = (e) => {
        const {name,value} = e.target;
        setLogindata(()=>({...Logindata,[name]:value}));
        setuserdata(()=>({...userdata,[name]:value}));
            
        };

        const onsubmithandler = (e) => {
            e.preventDefault();
            if(Logindata.UserName === "Admin" && Logindata.Password === "Admin")
                    {
                        navigate("/Home");
                    }
                }

    return(
        <>
        <form onSubmit={onsubmithandler}>
            <div>
            <label>Username  : </label>
            <input type="text" name="UserName" value={Logindata.UserName} onChange={e=>onchangehandler(e)} />
        </div>
        <div>
            <label>Password  : </label>
            <input type="text" name="Password" value={Logindata.Password} onChange={e=>onchangehandler(e)} />
        </div>
        <div>
            <button type="submit">Login</button>
        </div>
        </form>
    
        
        </>
    )
    }