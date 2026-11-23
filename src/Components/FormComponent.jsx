import React from 'react'
import { useState,useEffect } from 'react'
import { TableComponent } from './TableComponent'
import axios from 'axios'

const FormComponent = () =>{

    const [formData, setFormData] = useState({Studentid: "", Name:"",Age:"",Department:"",Gender:"",IsActive:false})
    const [students, setStudents] = useState([])
    const [isEditMode, setIsEditMode] = useState(false);

    const handleOnchange = (e) =>{
        const{ name, value,type, checked } = e.target;
        setFormData((prev)=>({...prev,[name]:type === "checkbox" ? checked :value}));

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
          
          
            setIsEditMode(false);
            if(response.status == 200)setFormData({Studentid: "", Name:"",Age:"",Department:"",Gender:"",IsActive:false})
           
       
    }

    const handleEdit = (student) => {
    setFormData({
        Studentid:student.Studentid,
        Name: student.Name,
        Age: student.Age,
        Department: student.Department,
        Gender: student.Gender,
        IsActive: student.IsActive === true || student.IsActive === "true"
    });
        setIsEditMode(true);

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
           <input type="text" value={formData.Name} name="Name" placeholder="EnterName" onChange={(e)=>handleOnchange(e)}></input>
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