import { useEffect, useState } from "react";
import API from "../api";

function Dashboard() {
  const [items, setItems] = useState([]);
  const [title, setTitle] = useState("");

  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    window.location = "/";
  };

  const getItems = async () => {
    const res = await API.get("/items", {
      headers: { authorization: token }
    });
    setItems(res.data);
  };

  const addItem = async () => {
    await API.post("/items", { title }, {
      headers: { authorization: token }
    });
    getItems();
  };

  const deleteItem = async (id) => {
    await API.delete(`/items/${id}`, {
      headers: { authorization: token }
    });
    getItems();
  };

  useEffect(() => {
    getItems();
  }, []);

  return (
    <div>
      <div className="navbar">
        <h3>🌾 Farm Dashboard</h3>
        <button onClick={logout}>Logout</button>
      </div>

      <div className="container">
        <div className="card">
          <h2>📊 Manage Data</h2>

          <input
            placeholder="Enter Item"
            onChange={e => setTitle(e.target.value)}
          />
          <button onClick={addItem}>Add</button>

          {items.map(i => (
            <div className="item" key={i.id}>
              {i.title}
              <button onClick={() => deleteItem(i.id)}>Delete</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;