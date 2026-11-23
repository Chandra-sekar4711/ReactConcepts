import React from 'react'
import {useState,useEffect} from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'

export function Mark () {

    const[mark,setmark] = useState({markid:"",English: "",Tamil:"",Maths:"",HighestMark:"",ALLOK:"",Result:""});
    const[markdata,setmarkdata] = useState([]);
    const[isEditMode,setIsEditMode] = useState(false);
    const navigate = useNavigate();

    const onChangehandler = (e) =>{
             console.log(e.name);
             const {name,value,type,checked} = e.target;
             setmark(()=>({...mark,[name]:type === "checkbox" ? checked:value}));
    }

    const onsubmithandler = async (e) =>{
      e.preventDefault();
      try{
         const{markid,...markdatasave} = mark;
         let response;
         let payload;

         if(isEditMode)
         {
             payload = mark;
           response = await axios.put('http://localhost:8080/api/v1/mark/updatemarks',payload).then((prev)=>prev);
         }
         else{
          payload = markdatasave;
           response = await axios.post('http://localhost:8080/api/v1/mark/savemarks',payload).then((prev)=>{Getallmarks(); return prev});
         }
        if(response.status == 200)
        {
           await Getallmarks();
           setIsEditMode(false);
          console.log(response.data);
        }
      }
      catch(errro){
        console.log(mark)

      }

    }

    const Getallmarks = async (e) =>{
        try{
            axios.get('http://localhost:8080/api/v1/mark/getmarks').then((res)=>{setmarkdata(res.data); return res});
        }catch(error){
            console.log(error);
        }
    }

     const onEdithandler = (mark) => {
        setmark({
            markid: mark.markid,
            English:mark.English,
            Tamil: mark.Tamil,
            Maths: mark.Maths,
            HighestMark: mark.HighestMark,
            ALLOK: mark.ALLOK,
            Result: mark.Result
        });

       setIsEditMode(true);

    };

    const onDeletehandler = async (markid) => {
        try{
           const response =  await axios.delete(`http://localhost:8080/api/v1/mark/deletemark/${markid}`).then((prev)=>{return prev})
           if(response.status == 200)
           {
            await Getallmarks();
           }
        }
        catch(error){
              console.log(error);
        }
        }
            const onViewhandler = (id) => {
            navigate(`/Profile/${id}`);
            };

    useEffect(()=>{
        Getallmarks();
    },[])

    return (
        <div>
        <form onSubmit={(prev)=>onsubmithandler(prev)}>
          <center><h1>Mark Page</h1></center>  
          <div>
                <label>English : </label>
                <input type ="text" name="English" value={mark.English} onChange={(prev)=>onChangehandler(prev)} />
          </div>
           <div>
                <label >Tamil : </label>
                <input type ="text" name="Tamil" value={mark.Tamil} onChange={(prev)=>onChangehandler(prev)} />
          </div>
           <div>
                <label>Maths</label>
                <input type ="text" name="Maths" value={mark.Maths} onChange={(prev)=>onChangehandler(prev)} />
          </div>
         <div>
         <label>HighestMark</label>
         <select name="HighestMark" value={mark.HighestMark} onChange={(prev)=>onChangehandler(prev)}>
            <option value="GK">GK</option>
            <option value="PT">PT</option>
            <option value="PAINTING">PAINTING</option>
         </select>
         </div>
         <div>
         <label>All OK : </label>
         <input type="checkbox" name="ALLOK" value="ALLOK" checked={mark.ALLOK} onChange={(prev)=>onChangehandler(prev)} />
         </div>
          <div>
           <label>Result </label>
           <div>
           
           <input type="radio" name="Result" value="Pass" checked={mark.Result === "Pass"} onChange={(prev)=>onChangehandler(prev)} />
           <label>PASS: </label>
           <input type="radio" name="Result" value="Fail" checked={mark.Result === "Fail"} onChange={(prev)=>onChangehandler(prev)} />
           <label>FAIL: </label>
           </div>
          </div>
          <button type="submit">{!isEditMode ? "save" : "Update"}</button>
          </form >
         <Table Delete={onDeletehandler} Edit={onEdithandler} View={onViewhandler} markdata={markdata}></Table>
        </div>
    )
}

const Table = ({markdata,Edit,Delete,View}) =>{
    
     const header =  Object.keys(markdata[0] || []);
    return(
        <table>
           <thead>
                <tr>
                    {header.map((prev)=>(<th key={prev}>{prev}</th>))}
                </tr>
           </thead>
           <tbody>
             {markdata.map((mark)=>(
                <tr key={mark.markid}>{Object.values(mark).map((data,index)=>(<td key={index}>{data}</td>))}
                <td >
                  <button type="button" onClick={() => Edit(mark)}>Edit</button> 
                </td>
                <td >
                  <button type="button" onClick={() => Delete(mark.markid)}>Delete</button> 
                </td>
                <td >
                  <button type="button" onClick={() => View(mark.markid)}> View</button> 
                </td>
                </tr>
             ))}

           </tbody>
        </table>
    )
}

export default Table

