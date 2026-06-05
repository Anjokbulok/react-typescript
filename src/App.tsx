import { useState } from 'react';
import Swal from 'sweetalert2';
import './App.css';

interface Student {
  id: number;
  studentName: string;
  studentYearLevel: number;
  studentCourse: string;
}

function App() {
  const [students, setStudents] = useState<Student[]>([]);
  const [studentName, setStudentName] = useState('');
  const [studentYearLevel, setStudentYearLevel] = useState(1);
  const [studentCourse, setStudentCourse] = useState('');
  const [search, setSearch] = useState('');
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);

  const addStudent = () => {
    if (
      !studentName.trim() ||
      !studentCourse.trim() ||
      studentYearLevel < 1
    ) {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Please fill all fields!',
      });
      return;
    }

    const newStudent: Student = {
      id: Date.now(),
      studentName,
      studentYearLevel,
      studentCourse,
    };

    setStudents([...students, newStudent]);

    setStudentName('');
    setStudentYearLevel(1);
    setStudentCourse('');

    Swal.fire({
      icon: 'success',
      title: 'Student Added!',
      text: 'New student has been added successfully.',
      timer: 1500,
      showConfirmButton: false,
    });
  };

  const deleteStudent = (id: number) => {
    Swal.fire({
      title: 'Delete Student?',
      text: 'This action cannot be undone!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc3545',
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Yes, Delete',
    }).then((result) => {
      if (result.isConfirmed) {
        setStudents(
          students.filter((student) => student.id !== id)
        );

        Swal.fire({
          icon: 'success',
          title: 'Deleted!',
          text: 'Student removed successfully.',
          timer: 1500,
          showConfirmButton: false,
        });
      }
    });
  };

  const openEdit = (student: Student) => {
    setEditingStudent({ ...student });
  };

  const saveEdit = () => {
    if (!editingStudent) return;

    setStudents(
      students.map((student) =>
        student.id === editingStudent.id
          ? editingStudent
          : student
      )
    );

    setEditingStudent(null);

    Swal.fire({
      icon: 'success',
      title: 'Updated!',
      text: 'Student information updated successfully.',
      timer: 1500,
      showConfirmButton: false,
    });
  };

  const filteredStudents = students.filter((student) =>
    student.studentName
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>React Student Crud</h1>
      <br />
      <div className="form-container">
        <input
          type="text"
          placeholder="Student Name"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Year Level"
          value={studentYearLevel}
          onChange={(e) =>
            setStudentYearLevel(Number(e.target.value))
          }
        />

        <input
          type="text"
          placeholder="Course"
          value={studentCourse}
          onChange={(e) => setStudentCourse(e.target.value)}
        />

        <button onClick={addStudent}>
          Add Student
        </button>
      </div>

      <input
        className="search"
        type="text"
        placeholder="Search Student..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* <h3>Total Students: {students.length}</h3> */}

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Year Level</th>
            <th>Course</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredStudents.length > 0 ? (
            filteredStudents.map((student) => (
              <tr key={student.id}>
                <td>{student.studentName}</td>
                <td>{student.studentYearLevel}</td>
                <td>{student.studentCourse}</td>

                <td>
                  <button
                    className="edit-btn"
                    onClick={() => openEdit(student)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      deleteStudent(student.id)
                    }
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={4}>
                No students found.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {editingStudent && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Edit Student</h2>

            <input
              type="text"
              value={editingStudent.studentName}
              onChange={(e) =>
                setEditingStudent({
                  ...editingStudent,
                  studentName: e.target.value,
                })
              }
            />

            <input
              type="number"
              value={editingStudent.studentYearLevel}
              onChange={(e) =>
                setEditingStudent({
                  ...editingStudent,
                  studentYearLevel: Number(
                    e.target.value
                  ),
                })
              }
            />

            <input
              type="text"
              value={editingStudent.studentCourse}
              onChange={(e) =>
                setEditingStudent({
                  ...editingStudent,
                  studentCourse: e.target.value,
                })
              }
            />

            <div className="modal-buttons">
              <button
                className="save-btn"
                onClick={saveEdit}
              >
                Save
              </button>

              <button
                className="cancel-btn"
                onClick={() =>
                  setEditingStudent(null)
                }
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

