import React, { useEffect, useState } from "react";
import api from "./api";

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    studentName: "",
    grade: "",
    subject: ""
  });
  const [editId, setEditId] = useState(null);

  const fetchStudents = async () => {
    const res = await api.get("/students");
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await api.put(`/students/${editId}`, form);
      setEditId(null);
    } else {
      await api.post("/students", form);
    }

    setForm({ studentName: "", grade: "", subject: "" });
    fetchStudents();
  };

  const handleEdit = (student) => {
    setForm({
      studentName: student.studentName,
      grade: student.grade,
      subject: student.subject
    });
    setEditId(student._id);
  };

  const handleDelete = async (id) => {
    await api.delete(`/students/${id}`);
    fetchStudents();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded shadow">
        <h2 className="text-2xl font-bold mb-4 text-center">
          Student Record Management
        </h2>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6"
        >
          <input
            className="border p-2 rounded"
            placeholder="Student Name"
            value={form.studentName}
            onChange={(e) =>
              setForm({ ...form, studentName: e.target.value })
            }
            required
          />

          <input
            className="border p-2 rounded"
            placeholder="Grade"
            value={form.grade}
            onChange={(e) =>
              setForm({ ...form, grade: e.target.value })
            }
            required
          />

          <input
            className="border p-2 rounded"
            placeholder="Subject"
            value={form.subject}
            onChange={(e) =>
              setForm({ ...form, subject: e.target.value })
            }
            required
          />

          <button
            type="submit"
            className="bg-blue-600 text-white rounded px-4 py-2 hover:bg-blue-700"
          >
            {editId ? "Update" : "Add"}
          </button>
        </form>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border">
            <thead className="bg-gray-200">
              <tr>
                <th className="border p-2">Name</th>
                <th className="border p-2">Grade</th>
                <th className="border p-2">Subject</th>
                <th className="border p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s._id} className="text-center">
                  <td className="border p-2">{s.studentName}</td>
                  <td className="border p-2">{s.grade}</td>
                  <td className="border p-2">{s.subject}</td>
                  <td className="border p-2 space-x-2">
                    <button
                      onClick={() => handleEdit(s)}
                      className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(s._id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {students.length === 0 && (
                <tr>
                  <td
                    colSpan="4"
                    className="border p-4 text-center text-gray-500"
                  >
                    No students found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default App;
