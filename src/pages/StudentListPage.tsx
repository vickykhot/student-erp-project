import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Student } from "../data/students";

type Props = {
  students: Student[];
  onDelete: (id: number) => void;
};

export default function StudentListPage({ students, onDelete }: Props) {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [filterBranch, setFilterBranch] = useState("All");
  const [sortBy, setSortBy] = useState("none");

  // ⭐ NEW: Advanced filters
  const [minMarks, setMinMarks] = useState("");
  const [minAttendance, setMinAttendance] = useState("");

  const branches = ["All", ...Array.from(new Set(students.map((s) => s.branch)))];

  // 🔍 FILTER + SEARCH + ADVANCED FILTER
  let filtered = students.filter((s) => {
    const matchSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.rollNo.toLowerCase().includes(search.toLowerCase());

    const matchBranch =
      filterBranch === "All" || s.branch === filterBranch;

    const matchMarks =
      minMarks === "" || s.marks >= Number(minMarks);

    const matchAttendance =
      minAttendance === "" || s.attendance >= Number(minAttendance);

    return matchSearch && matchBranch && matchMarks && matchAttendance;
  });

 
  if (sortBy === "marks") {
    filtered = [...filtered].sort((a, b) => b.marks - a.marks);
  } else if (sortBy === "attendance") {
    filtered = [...filtered].sort((a, b) => b.attendance - a.attendance);
  }

  const downloadCSV = () => {
    const headers = [
      "Name",
      "Roll No",
      "Branch",
      "Attendance",
      "Marks",
      "Fees",
      "Status",
    ];

    const rows = students.map((s) => [
      s.name,
      s.rollNo,
      s.branch,
      s.attendance,
      s.marks,
      s.fees,
      s.feesPaid ? "Paid" : "Pending",
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers, ...rows].map((e) => e.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "students_data.csv");
    document.body.appendChild(link);
    link.click();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Students</h1>

        <div className="flex gap-3">
          <button
            onClick={downloadCSV}
            className="bg-green-600 text-white px-4 py-2 rounded-lg"
          >
            Download Data
          </button>

          <button
            onClick={() => navigate("/add-student")}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            + Add Student
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mb-5">
        <input
          type="text"
          placeholder="Search by name or roll..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-3 py-2 border border-gray-200 rounded-lg text-sm w-full md:w-1/4"
        />

        <select
          value={filterBranch}
          onChange={(e) => setFilterBranch(e.target.value)}
          className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
        >
          {branches.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
        >
          <option value="none">Sort By</option>
          <option value="marks">Marks (High → Low)</option>
          <option value="attendance">Attendance (High → Low)</option>
        </select>

        <input
          type="number"
          placeholder="Min Marks"
          value={minMarks}
          onChange={(e) => setMinMarks(e.target.value)}
          className="px-3 py-2 border rounded-lg text-sm"
        />

        <input
          type="number"
          placeholder="Min Attendance"
          value={minAttendance}
          onChange={(e) => setMinAttendance(e.target.value)}
          className="px-3 py-2 border rounded-lg text-sm"
        />
      </div>

   
      <div className="bg-white shadow rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">Name</th>
              <th>Roll</th>
              <th>Branch</th>
              <th>Attendance</th>
              <th>Marks</th>
              <th>Fees</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((s) => (
              <tr key={s.id} className="border-t">
                <td className="p-3">{s.name}</td>
                <td>{s.rollNo}</td>
                <td>{s.branch}</td>

                <td>
                  <span
                    className={`px-2 py-1 text-xs rounded-full font-semibold ${
                      s.attendance >= 75
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {s.attendance}%
                  </span>
                </td>

                <td>{s.marks}</td>

                <td>
                  {s.feesPaid ? (
                    <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-700">
                      Paid
                    </span>
                  ) : (
                    <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-600">
                      Pending
                    </span>
                  )}
                </td>

                <td>
                  <button
                    onClick={() => navigate(`/students/${s.id}`)}
                    className="text-blue-500 mr-2"
                  >
                    View
                  </button>
                  <button
                    onClick={() => onDelete(s.id)}
                    className="text-red-500"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <p className="text-center py-4 text-gray-400">
            No students found
          </p>
        )}
      </div>
    </div>
  );
}