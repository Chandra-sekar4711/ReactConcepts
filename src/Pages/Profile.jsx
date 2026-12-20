    import  React from 'react'
    import {useParams} from 'react-router-dom'
    import axios from 'axios'
    import {useState,useEffect} from 'react'
    import {useContext} from 'react'
    import {userContext} from '../Context/UserContext'
    import { useSelector } from 'react-redux'

    export const Profile = () =>{
       
        const {userdata} = useContext(userContext)
        const user = useSelector((state) => state.User);
        console.log(`===>${user}`)

        const [studentdata,setstudentdata] = useState({});
        const {markid} = useParams();

        useEffect(()=>{
            getmarkByid(markid);
        },[markid])

        const getmarkByid = async (markid) =>{
            try{
                const response = await axios.get(`http://localhost:8080/api/v1/mark/getmarks/${markid}`).then(prev=>prev);
                setstudentdata(response.data);
            }
            catch(error)
            {
                    console.log(error);
            }

        }

        console.log("PROFILE ====>" + userdata)
        return(
            <div>
                <h1>Logged In User</h1>
                <h3>UserName : {userdata.UserName}</h3>
                 <h3>Password : {user.Password}</h3>
            <table>
                    <thead>
                        <tr>
                            {Object.keys(studentdata).map((prev)=>(<th>{prev}</th>))}
                        </tr>
                    </thead>
                    <tbody>
                    <tr>
            {Object.values(studentdata).map((value, index) => (
                <td key={index}>{value}</td>
            ))}
            </tr>
                    </tbody>
                    
            </table>
            </div>
        )
    }

    export default Profile;