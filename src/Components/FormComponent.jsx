import React from 'react'
import { useState,useEffect,useRef } from 'react'
import { TableComponent } from './TableComponent'
import {useReducer} from 'react'
import axios from 'axios'

const FormComponent = () =>{

    // const [formData, setFormData] = useState({Studentid: "", Name:"",Age:"",Department:"",Gender:"",IsActive:false})
    // const [isEditMode, setIsEditMode] = useState(false);

   const reducer = (state, action) =>{
  switch (action.type) {
    case "UPDATE":
      return {...state,formData: {...state.formData, [action.name]: action.value }};

    case "EDIT":
      return {
        formData: {
          Studentid: action.student.Studentid,
          Name: action.student.Name,
          Age: action.student.Age,
          Department: action.student.Department,
          Gender: action.student.Gender,
          IsActive:
            action.student.IsActive === true ||
            action.student.IsActive === "true"
        },
        isEditMode: true
      };

    case "RESET":
      return {
        formData: {
          Studentid: "",
          Name: "",
          Age: "",
          Department: "",
          Gender: "",
          IsActive: false
        },
        isEditMode: false
      };

    default:
      return state;
  }
}


    const [state,dispatch] =  useReducer(reducer,{formData:{Studentid: "", Name:"",Age:"",Department:"",Gender:"",IsActive:false},isEditMode:false})
    const [students, setStudents] = useState([])
     const { formData, isEditMode } = state;


    const nameref = useRef();
    console.log(nameref);

    const handleOnchange = (e) =>{
        const{ name, value,type, checked } = e.target;

        dispatch({
            name,
            value:type === "checkbox"?checked:value,
            type:"UPDATE",

        })
        // setFormData((prev)=>({...prev,[name]:type === "checkbox" ? checked :value}));

    }

    const submithandler = async (e) =>{
        e.preventDefault();
        const { Studentid, ...studentData } = formData;
        let payload;
        let response;
        if (isEditMode) {
              payload = { ...formData, Studentid: Number(formData.Studentid)  };       
              response =await  axios.put('http://localhost:8080/api/v1/student/updatestudents', payload).then((res)=>{fetchStudent(); return res});
        }
        else {
          payload = { ...studentData , Age: Number(formData.Age)  };
          response = await axios.post('http://localhost:8080/api/v1/student/savestudents', payload).then((res)=>{fetchStudent(); return res});
        }
          
          
            if(response.status == 200)
            dispatch({ type: "RESET" });
           
       
    }

    const handleEdit = (student) => {

         dispatch({
            type:"EDIT",
            student

        })
    // setFormData({
    //     Studentid:student.Studentid,
    //     Name: student.Name,
    //     Age: student.Age,
    //     Department: student.Department,
    //     Gender: student.Gender,
    //     IsActive: student.IsActive === true || student.IsActive === "true"
    // });
        // setIsEditMode(true);
        // nameref.current.focus();
    };


 const deleteStudent = async (studentId) => {
    try {
        const response = await fetch(
            `http://localhost:8080/api/v1/student/deletestudent/${studentId}`,
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {
            throw new Error("Failed to delete student");
        }

        console.log("Student deleted successfully");

        await fetchStudent();

    } catch (error) {
        console.error("Delete error:", error);
    }
};

    const fetchStudent = async () => {
            try {
                const response = await fetch(
                    'http://localhost:8080/api/v1/student/getstudents'
                );

                if (!response.ok) {
                    throw new Error('Failed to fetch student');
                }

                const data = await response.json();

                setStudents(data);

            } catch (error) {
                console.error(error);
            }
        };

   useEffect(() => {
        fetchStudent();
    }, []);

    return (
        <>
        <form onSubmit={submithandler}>
         <div>
           <h3>Name</h3>
           <input ref={nameref} type="text" value={formData.Name} name="Name" placeholder="EnterName" onChange={(e)=>handleOnchange(e)}></input>
         </div>
         <div>
           <h3>Age</h3>
           <input type="text" value={formData.Age} name="Age" placeholder="EnterAge" onChange={(e)=>handleOnchange(e)}></input>
         </div>
         <div>
           <h3>Depatment</h3>
           <select value={formData.Department} name="Department" onChange={(e)=>handleOnchange(e)}  >
             <option value="Select">Selec...</option>
              <option value="CSE">CSE</option>
              <option value="MECH">MECH</option>
              <option value="BIOTECH">BIOTEACH</option>
           </select>
         </div>
         <div>
           <h3>Gender</h3>
           <h3>Male</h3>
            <input type ="radio"  checked={formData.Gender === "Male"} name="Gender" value="Male"  onChange={((e)=>handleOnchange(e))}></input>
            <h3>Female</h3>
            <input type ="radio" checked={formData.Gender === "Female"} name="Gender" value="Female"   onChange={((e)=>handleOnchange(e))}></input>
         </div>
         <div>
              <h3>Action</h3>
              <label>Active</label>
              <input type="checkbox" checked={formData.IsActive}  name="IsActive" onChange={(e)=>handleOnchange(e)}></input>
               
         </div>

         <div>
            <button type="submit">{isEditMode ? "Update" : "Save" }</button>
         </div>

         <h1>Student DataTable</h1>
         <TableComponent  edit={handleEdit} students={students} deletestudent={deleteStudent}></TableComponent>

        </form>
        
        </>
    )
}

export default FormComponent





