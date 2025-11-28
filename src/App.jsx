import { useState } from "react";
import "./App.css";

function App() {
  const students = [
    { roll: "101", name: "Amrutha Varshini" },
    { roll: "102", name: "Sita" },
    { roll: "103", name: "Rama" },
    { roll: "104", name: "hima" },
    { roll: "105", name: "krishna" },
  ];

  const [search, setSearch] = useState("");

  const filteredStudents = students.filter((stu) =>
    stu.name.toLowerCase().includes(search.toLowerCase()) ||
    stu.roll.includes(search)
  );

  return (
    <div className="container">
      <h1>Live Search Filter – Student List</h1>

      <input
        type="text"
        placeholder="Search by name or roll number..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="searchBox"
      />

      <ul className="listBox">
        {filteredStudents.length > 0 ? (
          filteredStudents.map((stu) => (
            <li key={stu.roll} className="listItem">
              <span>{stu.roll}</span> — <strong>{stu.name}</strong>
            </li>
          ))
        ) : (
          <p className="noData">No matching students found</p>
        )}
      </ul>
    </div>
  );
}

export default App;