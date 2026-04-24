import { useNavigate } from "react-router-dom";
import { Student } from "../data/students";

type StudentDetailsProps = {
  student: Student | undefined;
  onDelete: (id: number) => void;
};

export default function StudentDetailsPage({ student, onDelete }: StudentDetailsProps) {
  const navigate = useNavigate();

  if (!student) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <h2 className="text-xl font-semibold text-gray-600 mb-2">Student Not Found</h2>
        <button
          onClick={() => navigate("/students")}
          className="px-5 py-2 bg-blue-600 text-white rounded-lg"
        >
          Back to Students
        </button>
      </div>
    );
  }

  const studentData = student as Student;

  const getGrade = (marks: number) => {
    if (marks >= 90) return { grade: "A+", color: "text-green-600", bg: "bg-green-100" };
    if (marks >= 80) return { grade: "A", color: "text-green-600", bg: "bg-green-100" };
    if (marks >= 70) return { grade: "B+", color: "text-blue-600", bg: "bg-blue-100" };
    if (marks >= 60) return { grade: "B", color: "text-blue-600", bg: "bg-blue-100" };
    if (marks >= 50) return { grade: "C", color: "text-yellow-600", bg: "bg-yellow-100" };
    return { grade: "F", color: "text-red-600", bg: "bg-red-100" };
  };

  const gradeInfo = getGrade(studentData.marks);

  const getAttendanceStatus = (att: number) => {
    if (att >= 85) return { label: "Excellent", color: "text-green-700", bg: "bg-green-100" };
    if (att >= 75) return { label: "Good", color: "text-blue-700", bg: "bg-blue-100" };
    if (att >= 60) return { label: "Average", color: "text-yellow-700", bg: "bg-yellow-100" };
    return { label: "Poor", color: "text-red-700", bg: "bg-red-100" };
  };

  const attStatus = getAttendanceStatus(studentData.attendance);

  function handleDelete() {
    onDelete(studentData.id);
    navigate("/students");
  }

  return (
    <div>
      <button
        onClick={() => navigate("/students")}
        className="text-sm text-gray-500 hover:text-blue-600 mb-5"
      >
        ← Back to Students
      </button>


      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-6 mb-5 flex items-center gap-5">
        {/* Avatar */}
        <div className="w-20 h-20 rounded-2xl bg-white/20 flex items-center justify-center">
          <span className="text-3xl font-bold text-white">
            {studentData.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
          </span>
        </div>

        
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-white">{studentData.name}</h1>

          <div className="flex gap-3 mt-2 flex-wrap">
            <span className="bg-white/25 text-white px-3 py-1 rounded-full text-xs font-semibold">
              {studentData.rollNo}
            </span>

            <span className="bg-white/25 text-white px-3 py-1 rounded-full text-xs font-semibold">
              {studentData.branch}
            </span>

            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                studentData.feesPaid
                  ? "bg-green-500 text-white"
                  : "bg-red-500 text-white"
              }`}
            >
              {studentData.feesPaid ? "✓ Fees Paid" : "✗ Fees Pending"}
            </span>
          </div>
        </div>

        
        <button
          onClick={handleDelete}
          className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg"
        >
          Delete
        </button>
      </div>

     
      <div className="grid md:grid-cols-3 gap-5 mb-5">
        {/* Attendance */}
        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-sm text-gray-500 mb-2">Attendance</p>
          <h2 className="text-3xl font-bold">{studentData.attendance}%</h2>
          <span className={`text-xs px-2 py-1 rounded ${attStatus.bg} ${attStatus.color}`}>
            {attStatus.label}
          </span>
        </div>

        
        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-sm text-gray-500 mb-2">Marks</p>
          <h2 className="text-3xl font-bold">{studentData.marks}%</h2>
          <span className={`text-xs px-2 py-1 rounded ${gradeInfo.bg} ${gradeInfo.color}`}>
            {gradeInfo.grade}
          </span>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-sm text-gray-500 mb-2">Fees</p>
          <h2 className="text-3xl font-bold">₹{studentData.fees}</h2>
          <span
            className={`text-xs px-2 py-1 rounded ${
              studentData.feesPaid ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"
            }`}
          >
            {studentData.feesPaid ? "Paid" : "Pending"}
          </span>
        </div>
      </div>

      
      <div className="bg-white p-5 rounded-xl shadow">
        <h2 className="font-semibold mb-3">Student Details</h2>

        <div className="grid md:grid-cols-2 gap-3">
          <div>Name: {studentData.name}</div>
          <div>Roll: {studentData.rollNo}</div>
          <div>Branch: {studentData.branch}</div>
          <div>Attendance: {studentData.attendance}%</div>
          <div>Marks: {studentData.marks}%</div>
          <div>Fees: ₹{studentData.fees}</div>
        </div>
      </div>
    </div>
  );
}