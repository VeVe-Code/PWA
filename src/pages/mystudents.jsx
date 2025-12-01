import axios from "axios";
import React, { useEffect, useState } from "react";

function MystudentsUI() {

    // let [students, setStudents] = useState([]);

    // useEffect(() => {
    //     let fetchMyStudents = async () => {
    //         try {
    //             let response = await axios.get("/api/iam/my-students", {
    //                 headers: {
    //                     "x-mock-user": "u2"
    //                 }
    //             });

    //             console.log("API DATA:", response.data);

    //             // response.data = { students: [...] }
    //             setStudents(response.data.students || []);

    //         } catch (err) {
    //             console.error("Error fetching:", err);
    //         }
    //     };

    //     fetchMyStudents();
    // }, []);

    const students = [
        { id: 's1', name: 'Alice Johnson', teacherId: 'u2', course: 'Mathematics', year: '2' },
        { id: 's2', name: 'Bob Smith', teacherId: 'u2', course: 'Physics', year: '3' },
        { id: 's3', name: 'Charlie Brown', teacherId: 'u2', course: 'Chemistry', year: '1' },
    ];
    return (
        <div className="p-6">
            <h1 className="text-2xl font-semibold text-gray-800">My Students</h1>

            <table className="w-full table-auto">
                <thead className="bg-gray-100">
                    <tr>
                        <th className="px-4 py-2 border">ID</th>
                        <th className="px-4 py-2 border">Name</th>
                        <th className="px-4 py-2 border">Teacher ID</th>
                        <th className="px-4 py-2 border">Course</th>
                        <th className="px-4 py-2 border">Year</th>
                        <th className="px-4 py-2 border">Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {students.map(student => (
                        <tr key={student.id} className="hover:bg-gray-50">
                            <td className="px-4 py-2 border text-center">{student.id}</td>
                            <td className="px-4 py-2 border">{student.name}</td>
                            <td className="px-4 py-2 border">{student.teacherId}</td>
                            <td className="px-4 py-2 border">{student.course}</td>
                            <td className="px-4 py-2 border">{student.year}</td>

                            <td className="px-3 py-1 border text-center">
                                <button className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700">
                                    View
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default MystudentsUI;
