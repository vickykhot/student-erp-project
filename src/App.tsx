import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate, useParams } from "react-router-dom";
import { initialStudents, Student } from "./data/students";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import StudentListPage from "./pages/StudentListPage";
import AddStudentPage from "./pages/AddStudentPage";
import StudentDetailsPage from "./pages/StudentDetailsPage";
import Layout from "./components/Layout";


function StudentDetailsWrapper({
  students,
  onDelete,
}: {
  students: Student[];
  onDelete: (id: number) => void;
}) {
  const { id } = useParams();
  const student = students.find((s) => s.id === Number(id));
  return <StudentDetailsPage student={student} onDelete={onDelete} />;
}

export default function App() {
  const [students, setStudents] = useState<Student[]>(initialStudents);

  function handleAddStudent(newStudent: Student) {
    setStudents((prev) => [...prev, newStudent]);
  }

  function handleDeleteStudent(id: number) {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  }

  return (
    <BrowserRouter>
      <Routes>
        
        <Route path="/" element={<LoginPage />} />


        <Route
          path="/dashboard"
          element={
            <Layout>
              <DashboardPage students={students} />
            </Layout>
          }
        />

        <Route
          path="/students"
          element={
            <Layout>
              <StudentListPage students={students} onDelete={handleDeleteStudent} />
            </Layout>
          }
        />

        <Route
          path="/add-student"
          element={
            <Layout>
              <AddStudentPage students={students} onAdd={handleAddStudent} />
            </Layout>
          }
        />


        <Route
          path="/students/:id"
          element={
            <Layout>
              <StudentDetailsWrapper
                students={students}
                onDelete={handleDeleteStudent}
              />
            </Layout>
          }
        />

        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
