export const TableComponent = ({ edit,students,deletestudent }) => {

    if (!students || students.length === 0) {
        return <p>No student data available</p>;
    }

    // Get column names from the first student
    const headers = Object.keys(students[0]);
    return (
        <table border="1">
            <thead>
                <tr>
                    {headers.map((header) => (
                        <th key={header}>
                            {header}g
                        </th>
                    ))}
                </tr>
            </thead>

            <tbody>
               {students.map((data)=>(
                <tr key={data.Studentid}> 
                     {Object.values(data).map((res)=>
                     <td key={res}>
                        {res}
                      </td>)}
                       <td>
                            <button type="button" onClick={() => edit(data)}>
                                Edit
                            </button>
                        </td>
                        <td>
                            <button type="button" onClick={() => deletestudent(data.Studentid)}>
                                Delete
                            </button>
                        </td>
                
                </tr>))}
            </tbody>
        </table>
    );
};