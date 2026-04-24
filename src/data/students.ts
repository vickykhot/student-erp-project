export type Student = {
  id: number;
  name: string;
  rollNo: string;
  branch: string;
  attendance: number;
  marks: number;
  fees: number;
  feesPaid: boolean;
};

export const initialStudents: Student[] = [
  { id: 1,  name: "Omkar Patil",       rollNo: "CS001", branch: "Computer Science", attendance: 88, marks: 74, fees: 45000, feesPaid: true  },
  { id: 2,  name: "Saurabh Shinde",    rollNo: "CS002", branch: "Computer Science", attendance: 76, marks: 68, fees: 45000, feesPaid: false },
  { id: 3,  name: "Pratik Deshmukh",   rollNo: "ME003", branch: "Mechanical Engg",  attendance: 91, marks: 82, fees: 42000, feesPaid: true  },
  { id: 4,  name: "Rohit Pawar",       rollNo: "CE004", branch: "Civil Engg",       attendance: 65, marks: 55, fees: 40000, feesPaid: false },
  { id: 5,  name: "Akash Jadhav",      rollNo: "CS005", branch: "Computer Science", attendance: 82, marks: 79, fees: 45000, feesPaid: true  },
  { id: 6,  name: "Nikhil More",       rollNo: "EE006", branch: "Electrical Engg",  attendance: 70, marks: 63, fees: 41000, feesPaid: false },
  { id: 7,  name: "Aditya Kulkarni",   rollNo: "CS007", branch: "Computer Science", attendance: 95, marks: 91, fees: 45000, feesPaid: true  },
  { id: 8,  name: "Swapnil Patil",     rollNo: "ME008", branch: "Mechanical Engg",  attendance: 80, marks: 72, fees: 42000, feesPaid: true  },
  { id: 9,  name: "Sanket Joshi",      rollNo: "CE009", branch: "Civil Engg",       attendance: 58, marks: 49, fees: 40000, feesPaid: false },
  { id: 10, name: "Tejas Gaikwad",     rollNo: "EE010", branch: "Electrical Engg",  attendance: 87, marks: 76, fees: 41000, feesPaid: true  },
  { id: 11, name: "Rahul Chavan",      rollNo: "CS011", branch: "Computer Science", attendance: 73, marks: 67, fees: 45000, feesPaid: false },
  { id: 12, name: "Amol Shinde",       rollNo: "ME012", branch: "Mechanical Engg",  attendance: 90, marks: 85, fees: 42000, feesPaid: true  },
  { id: 13, name: "Kunal Patil",       rollNo: "CE013", branch: "Civil Engg",       attendance: 62, marks: 54, fees: 40000, feesPaid: false },
  { id: 14, name: "Shubham Deshmukh",  rollNo: "CS014", branch: "Computer Science", attendance: 84, marks: 80, fees: 45000, feesPaid: true  },
  { id: 15, name: "Yash Thakur",       rollNo: "EE015", branch: "Electrical Engg",  attendance: 77, marks: 70, fees: 41000, feesPaid: true  },
  { id: 16, name: "Abhishek More",     rollNo: "CS016", branch: "Computer Science", attendance: 69, marks: 61, fees: 45000, feesPaid: false },
  { id: 17, name: "Ganesh Jadhav",     rollNo: "ME017", branch: "Mechanical Engg",  attendance: 93, marks: 88, fees: 42000, feesPaid: true  },
  { id: 18, name: "Ajinkya Patil",     rollNo: "CE018", branch: "Civil Engg",       attendance: 75, marks: 66, fees: 40000, feesPaid: true  },
  { id: 19, name: "Tushar Pawar",      rollNo: "EE019", branch: "Electrical Engg",  attendance: 81, marks: 73, fees: 41000, feesPaid: false },
  { id: 20, name: "Vishal Shinde",     rollNo: "CS020", branch: "Computer Science", attendance: 86, marks: 78, fees: 45000, feesPaid: true  },
  { id: 21, name: "Mahesh Deshmukh",   rollNo: "ME021", branch: "Mechanical Engg",  attendance: 67, marks: 58, fees: 42000, feesPaid: false },
  { id: 22, name: "Rohan Kulkarni",    rollNo: "CE022", branch: "Civil Engg",       attendance: 89, marks: 83, fees: 40000, feesPaid: true  },
  { id: 23, name: "Deepak Jadhav",     rollNo: "EE023", branch: "Electrical Engg",  attendance: 72, marks: 64, fees: 41000, feesPaid: false },
  { id: 24, name: "Pankaj Patil",      rollNo: "CS024", branch: "Computer Science", attendance: 94, marks: 90, fees: 45000, feesPaid: true  },
  { id: 25, name: "Santosh Shinde",    rollNo: "ME025", branch: "Mechanical Engg",  attendance: 78, marks: 71, fees: 42000, feesPaid: true  },
];
