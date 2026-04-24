import { useState } from "react";
import { Student } from "../data/students";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type DashboardProps = {
  students: Student[];
};

export default function DashboardPage({ students }: DashboardProps) {
  const [showGraph, setShowGraph] = useState(false);

  const totalStudents = students.length;

  const avgAttendance =
    totalStudents === 0
      ? 0
      : Math.round(
          students.reduce((sum, s) => sum + s.attendance, 0) / totalStudents
        );

  const avgMarks =
    totalStudents === 0
      ? 0
      : Math.round(
          students.reduce((sum, s) => sum + s.marks, 0) / totalStudents
        );

  const pendingFees = students
    .filter((s) => !s.feesPaid)
    .reduce((sum, s) => sum + s.fees, 0);

  const feesPaidCount = students.filter((s) => s.feesPaid).length;
  const feesUnpaidCount = students.filter((s) => !s.feesPaid).length;
  const lowAttendance = students.filter((s) => s.attendance < 75).length;

  const chartData = [...students]
    .sort((a, b) => b.marks - a.marks)
    .slice(0, 10)
    .map((s) => ({
      name: s.name.split(" ")[0],
      marks: s.marks,
      attendance: s.attendance,
    }));

  // Branch distribution
  const branchMap: Record<string, number> = {};
  students.forEach((s) => {
    branchMap[s.branch] = (branchMap[s.branch] || 0) + 1;
  });

  const total = students.length;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-gray-500 text-sm mt-1">
            Overview of student data
          </p>
        </div>

        <button
          onClick={() => setShowGraph(!showGraph)}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold"
        >
          {showGraph ? "Hide Graph" : "Show Graph"}
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-6">
        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Total Students</p>
          <h2 className="text-2xl font-bold">{totalStudents}</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Avg Attendance</p>
          <h2 className="text-2xl font-bold">{avgAttendance}%</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Avg Marks</p>
          <h2 className="text-2xl font-bold">{avgMarks}%</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Pending Fees</p>
          <h2 className="text-2xl font-bold">
            ₹{pendingFees.toLocaleString()}
          </h2>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5 mb-6">
        {/* Branch */}
        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="font-semibold mb-4">Branch Distribution</h2>

          {Object.entries(branchMap).map(([branch, count]) => {
            const percent = Math.round((count / total) * 100);
            return (
              <div key={branch} className="mb-3">
                <div className="flex justify-between text-sm mb-1">
                  <span>{branch}</span>
                  <span>
                    {count} ({percent}%)
                  </span>
                </div>

                <div className="w-full bg-gray-200 h-2 rounded-full">
                  <div
                    className="bg-indigo-500 h-2 rounded-full"
                    style={{ width: `${percent}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>

    
        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="font-semibold mb-4">Quick Stats</h2>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-green-50 p-4 rounded-xl text-center">
              <p className="text-2xl font-bold text-green-600">
                {feesPaidCount}
              </p>
              <p className="text-sm text-green-700">Fees Paid</p>
            </div>

            <div className="bg-red-50 p-4 rounded-xl text-center">
              <p className="text-2xl font-bold text-red-500">
                {feesUnpaidCount}
              </p>
              <p className="text-sm text-red-700">Fees Pending</p>
            </div>

            <div className="bg-amber-50 p-4 rounded-xl text-center">
              <p className="text-2xl font-bold text-amber-500">
                {lowAttendance}
              </p>
              <p className="text-sm text-amber-700">
                Low Attendance (&lt;75%)
              </p>
            </div>

            <div className="bg-blue-50 p-4 rounded-xl text-center">
              <p className="text-2xl font-bold text-blue-600">
                {totalStudents - lowAttendance}
              </p>
              <p className="text-sm text-blue-700">
                Good Attendance
              </p>
            </div>
          </div>
        </div>
      </div>

      
      <div className="bg-white p-5 rounded-xl shadow mb-6">
        <h2 className="font-semibold mb-4">Recent Students</h2>

        <table className="w-full text-sm">
          <thead className="text-left text-gray-500">
            <tr>
              <th>Name</th>
              <th>Roll No</th>
              <th>Branch</th>
              <th>Attendance</th>
              <th>Fees</th>
            </tr>
          </thead>

          <tbody>
            {students.slice(0, 5).map((s) => (
              <tr key={s.id} className="border-t">
                <td className="py-2">{s.name}</td>
                <td>{s.rollNo}</td>
                <td>{s.branch}</td>

                <td>
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${
                      s.attendance >= 75
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {s.attendance}%
                  </span>
                </td>

                <td>
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${
                      s.feesPaid
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {s.feesPaid ? "Paid" : "Pending"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showGraph && (
        <div className="bg-white p-6 rounded-xl shadow mt-6">
          <h2 className="font-semibold mb-4">
            Top 10 Students (Marks & Attendance)
          </h2>

          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={chartData}>
              <XAxis
                dataKey="name"
                angle={-25}
                textAnchor="end"
                interval={0}
                height={60}
                tick={{ fontSize: 12 }}
              />
              <YAxis />
              <Tooltip />
              <Bar dataKey="marks" />
              <Bar dataKey="attendance" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}