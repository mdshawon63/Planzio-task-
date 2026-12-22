import { useEffect, useState } from "react";
import api from "./api";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem("access"));
  const [form, setForm] = useState({ username: "", password: "" });
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");

  const logout = () => {
    localStorage.removeItem("access");
    setLoggedIn(false);
    setTasks([]);
  };

  useEffect(() => {
    if (!loggedIn) return;
    api.get("tasks/")
      .then((res) => setTasks(res.data))
      .catch((err) => {
        if (err.response?.status === 401) logout();
        else setError("Data not found");
      });
  }, [loggedIn]);

  const login = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const { data } = await api.post("login/", form);
      localStorage.setItem("access", data.access);
      setLoggedIn(true);
    } catch {
      setError("Login error, check username/password ");
    }
  };

  if (!loggedIn) {
    return (
      <form onSubmit={login} className="max-w-sm mx-auto mt-24 p-6 space-y-3 shadow rounded-xl">
        <h1 className="text-3xl font-bold text-indigo-600">Planzio</h1>
        {error && <p className="text-red-600">{error}</p>}
        <input className="w-full border rounded p-2" placeholder="Username"
          value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
        <input className="w-full border rounded p-2" type="password" placeholder="Password"
          value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <button className="w-full bg-indigo-600 text-white rounded p-2">Login</button>
      </form>
    );
  }

  return (
    <div className="max-w-xl mx-auto p-6 space-y-3">
      <div className="flex justify-between">
        <h1 className="text-3xl font-bold text-indigo-600">Planzio</h1>
        <button onClick={logout} className="text-red-600">Logout</button>
      </div>
      {error && <p className="text-red-600">{error}</p>}
      {tasks.map((t) => (
        <div key={t.id} className="border rounded-xl p-4">
          <h2 className="font-semibold">{t.title} {t.is_done ? "✅" : "⏳"}</h2>
          <p className="text-gray-500">{t.description}</p>
        </div>
      ))}
    </div>
  );
}