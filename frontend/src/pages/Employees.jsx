import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Users,
  Plus,
  Search,
  Pencil,
  Trash2,
  ArrowLeft,
  X,
} from "lucide-react";
import API from "../services/api";

function Employees() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    position: "",
    salary: "",
  });

  const fetchEmployees = async () => {
    try {
      const res = await API.get("/employees", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setEmployees(res.data.employees);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const addEmployee = async () => {
    try {
      if (editingId) {
        await API.put(`/employees/${editingId}`, form, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        alert("Employee Updated");
      } else {
        await API.post("/employees", form, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        alert("Employee Added");
      }

      setForm({
        name: "",
        email: "",
        department: "",
        position: "",
        salary: "",
      });

      setEditingId(null);
      setShowModal(false);

      fetchEmployees();
    } catch (err) {
      console.log(err);
      alert("Operation Failed");
    }
  };

  const deleteEmployee = async (id) => {
    if (!window.confirm("Delete this employee?")) return;

    try {
      await API.delete(`/employees/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchEmployees();
    } catch (err) {
      console.log(err);
    }
  };

  const editEmployee = (emp) => {
    setEditingId(emp._id);

    setForm({
      name: emp.name,
      email: emp.email,
      department: emp.department,
      position: emp.position,
      salary: emp.salary,
    });

    setShowModal(true);
  };

  const filteredEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Users className="text-slate-800" size={34} />

            <div>
              <h1 className="text-3xl font-bold text-slate-900">
                Employee Management
              </h1>

              <p className="text-slate-500">
                Manage all employees from one place
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => navigate("/dashboard")}
              className="flex items-center gap-2 bg-white border px-4 py-2 rounded-lg hover:bg-slate-100"
            >
              <ArrowLeft size={18} />
              Dashboard
            </button>

            <button
              onClick={() => {
                setEditingId(null);

                setForm({
                  name: "",
                  email: "",
                  department: "",
                  position: "",
                  salary: "",
                });

                setShowModal(true);
              }}
              className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2 rounded-lg hover:bg-black"
            >
              <Plus size={18} />
              Add Employee
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow border p-5 mb-6">
          <div className="relative">
            <Search
              className="absolute left-4 top-3.5 text-slate-400"
              size={18}
            />

            <input
              type="text"
              placeholder="Search employee..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border rounded-lg pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-slate-900"
            />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow border overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-900 text-white">
              <tr>
                <th className="text-left px-6 py-4">Name</th>
                <th className="text-left px-6 py-4">Email</th>
                <th className="text-left px-6 py-4">Department</th>
                <th className="text-left px-6 py-4">Position</th>
                <th className="text-left px-6 py-4">Salary</th>
                <th className="text-center px-6 py-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredEmployees.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-10 text-slate-500">
                    No Employees Found
                  </td>
                </tr>
              ) : (
                filteredEmployees.map((emp) => (
                  <tr
                    key={emp._id}
                    className="border-t hover:bg-slate-50 transition"
                  >
                    <td className="px-6 py-4 font-medium">{emp.name}</td>

                    <td className="px-6 py-4">{emp.email}</td>

                    <td className="px-6 py-4">{emp.department}</td>

                    <td className="px-6 py-4">{emp.position}</td>

                    <td className="px-6 py-4 font-semibold">
                      ₹{Number(emp.salary).toLocaleString()}
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex justify-center gap-3">
                        <button
                          onClick={() => editEmployee(emp)}
                          className="p-2 rounded-lg bg-blue-100 text-blue-700 hover:bg-blue-200"
                        >
                          <Pencil size={18} />
                        </button>

                        <button
                          onClick={() => deleteEmployee(emp._id)}
                          className="p-2 rounded-lg bg-red-100 text-red-700 hover:bg-red-200"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {showModal && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl">
              <div className="flex items-center justify-between border-b p-5">
                <h2 className="text-xl font-bold">
                  {editingId ? "Update Employee" : "Add Employee"}
                </h2>

                <button
                  onClick={() => setShowModal(false)}
                  className="p-2 hover:bg-slate-100 rounded-lg"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <input
                  className="w-full border rounded-lg p-3"
                  placeholder="Name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                />

                <input
                  className="w-full border rounded-lg p-3"
                  placeholder="Email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                />

                <input
                  className="w-full border rounded-lg p-3"
                  placeholder="Department"
                  name="department"
                  value={form.department}
                  onChange={handleChange}
                />

                <input
                  className="w-full border rounded-lg p-3"
                  placeholder="Position"
                  name="position"
                  value={form.position}
                  onChange={handleChange}
                />

                <input
                  className="w-full border rounded-lg p-3"
                  placeholder="Salary"
                  name="salary"
                  value={form.salary}
                  onChange={handleChange}
                />

                <button
                  onClick={addEmployee}
                  className="w-full bg-slate-900 text-white py-3 rounded-lg hover:bg-black"
                >
                  {editingId ? "Update Employee" : "Add Employee"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Employees;

//test
