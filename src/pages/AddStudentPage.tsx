import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Student } from "../data/students";

type AddStudentProps = {
  students: Student[];
  onAdd: (student: Student) => void;
};

export default function AddStudentPage({ students, onAdd }: AddStudentProps) {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [branch, setBranch] = useState("");
  const [attendance, setAttendance] = useState("");
  const [marks, setMarks] = useState("");
  const [fees, setFees] = useState("");
  const [feesPaid, setFeesPaid] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [successMsg, setSuccessMsg] = useState("");

  const branchOptions = [
    "Computer Science",
    "Mechanical Engg",
    "Civil Engg",
    "Electrical Engg",
    "Electronics Engg",
    "Information Technology",
  ];

  function validate() {
    const newErrors: Record<string, string> = {};

    if (!name.trim()) newErrors.name = "Student name is required.";
    if (!rollNo.trim()) newErrors.rollNo = "Roll number is required.";
    else if (students.some((s) => s.rollNo.toLowerCase() === rollNo.toLowerCase()))
      newErrors.rollNo = "This Roll No already exists.";
    if (!branch) newErrors.branch = "Please select a branch.";
    if (!attendance) newErrors.attendance = "Attendance is required.";
    else if (Number(attendance) < 0 || Number(attendance) > 100)
      newErrors.attendance = "Attendance must be between 0 and 100.";
    if (!marks) newErrors.marks = "Marks are required.";
    else if (Number(marks) < 0 || Number(marks) > 100)
      newErrors.marks = "Marks must be between 0 and 100.";
    if (!fees) newErrors.fees = "Fees are required.";
    else if (Number(fees) <= 0) newErrors.fees = "Fees must be a positive number.";

    return newErrors;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const newStudent: Student = {
      id: Date.now(),
      name: name.trim(),
      rollNo: rollNo.trim().toUpperCase(),
      branch,
      attendance: Number(attendance),
      marks: Number(marks),
      fees: Number(fees),
      feesPaid,
    };

    onAdd(newStudent);
    setSuccessMsg(`Student "${newStudent.name}" has been added successfully!`);

    // Reset form
    setName("");
    setRollNo("");
    setBranch("");
    setAttendance("");
    setMarks("");
    setFees("");
    setFeesPaid(false);
    setErrors({});

    setTimeout(() => {
      navigate("/students");
    }, 1500);
  }

  function handleReset() {
    setName("");
    setRollNo("");
    setBranch("");
    setAttendance("");
    setMarks("");
    setFees("");
    setFeesPaid(false);
    setErrors({});
    setSuccessMsg("");
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <button
          onClick={() => navigate("/students")}
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-blue-600 transition mb-3"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back to Students
        </button>
        <h1 className="text-2xl font-bold text-gray-800">Add New Student</h1>
        <p className="text-sm text-gray-500 mt-1">Fill in the details below to register a new student.</p>
      </div>

      {/* Success Message */}
      {successMsg && (
        <div className="mb-5 flex items-center gap-3 bg-green-50 border border-green-200 text-green-700 text-sm px-5 py-3.5 rounded-xl">
          <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {successMsg} Redirecting...
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-base font-semibold text-gray-700 mb-5 pb-3 border-b border-gray-100">
            Student Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Student Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => { setName(e.target.value); setErrors((p) => ({ ...p, name: "" })); }}
                className={`w-full px-3.5 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${errors.name ? "border-red-400 bg-red-50" : "border-gray-300"}`}
              />
              {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
            </div>

           
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Roll Number <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={rollNo}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => { setRollNo(e.target.value); setErrors((p) => ({ ...p, rollNo: "" })); }}
                className={`w-full px-3.5 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${errors.rollNo ? "border-red-400 bg-red-50" : "border-gray-300"}`}
              />
              {errors.rollNo && <p className="text-xs text-red-500 mt-1">{errors.rollNo}</p>}
            </div>

            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Branch <span className="text-red-500">*</span>
              </label>
              <select
                value={branch}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => { setBranch(e.target.value); setErrors((p) => ({ ...p, branch: "" })); }}
                className={`w-full px-3.5 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${errors.branch ? "border-red-400 bg-red-50" : "border-gray-300"} ${!branch ? "text-gray-400" : "text-gray-800"}`}
              >
                <option value="">Select Branch</option>
                {branchOptions.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
              {errors.branch && <p className="text-xs text-red-500 mt-1">{errors.branch}</p>}
            </div>

            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Attendance (%) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                min="0"
                max="100"
                value={attendance}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => { setAttendance(e.target.value); setErrors((p) => ({ ...p, attendance: "" })); }}
                className={`w-full px-3.5 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${errors.attendance ? "border-red-400 bg-red-50" : "border-gray-300"}`}
              />
              {errors.attendance && <p className="text-xs text-red-500 mt-1">{errors.attendance}</p>}
            </div>

           
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Marks (%) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                min="0"
                max="100"
                value={marks}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => { setMarks(e.target.value); setErrors((p) => ({ ...p, marks: "" })); }}
                className={`w-full px-3.5 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${errors.marks ? "border-red-400 bg-red-50" : "border-gray-300"}`}
              />
              {errors.marks && <p className="text-xs text-red-500 mt-1">{errors.marks}</p>}
            </div>

          \
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Fees (₹) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                min="0"
                value={fees}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => { setFees(e.target.value); setErrors((p) => ({ ...p, fees: "" })); }}
                className={`w-full px-3.5 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${errors.fees ? "border-red-400 bg-red-50" : "border-gray-300"}`}
              />
              {errors.fees && <p className="text-xs text-red-500 mt-1">{errors.fees}</p>}
            </div>
          </div>

          \
          <div className="mt-5 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setFeesPaid(!feesPaid)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none ${feesPaid ? "bg-green-500" : "bg-gray-300"}`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-200 ${feesPaid ? "translate-x-6" : "translate-x-1"}`}
              />
            </button>
            <label className="text-sm font-medium text-gray-700">
              Fees Paid{" "}
              <span className={`font-semibold ${feesPaid ? "text-green-600" : "text-red-500"}`}>
                ({feesPaid ? "Yes" : "No"})
              </span>
            </label>
          </div>
        </div>

        
        <div className="flex flex-col sm:flex-row gap-3 mt-5">
          <button
            type="submit"
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-xl text-sm transition shadow-md hover:shadow-lg flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Add Student
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="flex-1 sm:flex-none sm:px-6 border border-gray-300 text-gray-600 font-semibold py-2.5 rounded-xl text-sm hover:bg-gray-50 transition"
          >
            Reset Form
          </button>
          <button
            type="button"
            onClick={() => navigate("/students")}
            className="flex-1 sm:flex-none sm:px-6 border border-gray-300 text-gray-600 font-semibold py-2.5 rounded-xl text-sm hover:bg-gray-50 transition"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
