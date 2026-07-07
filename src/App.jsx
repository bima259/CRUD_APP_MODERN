import { useState, useEffect } from "react";
import Particles from "./Particles";

export default function App() {
  // === Load items dari LocalStorage saat pertama kali render
  const [items, setItems] = useState(() => {
    try {
      const savedItems = JSON.parse(localStorage.getItem("sao-items"));
      return Array.isArray(savedItems) ? savedItems : [];
    } catch (err) {
      console.error("Failed to load items from localStorage:", err);
      return [];
    }
  });
  const [newItem, setNewItem] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [editValue, setEditValue] = useState("");

  // === Simpan items ke LocalStorage setiap kali items berubah
  useEffect(() => {
    try {
      localStorage.setItem("sao-items", JSON.stringify(items));
    } catch (err) {
      console.error("Failed to save items to localStorage:", err);
    }
  }, [items]);

  const addItem = () => {
    if (!newItem.trim()) return;
    setItems([...items, newItem]);
    setNewItem("");
  };

  const deleteItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const startEdit = (index) => {
    setEditIndex(index);
    setEditValue(items[index]);
  };

  const saveEdit = () => {
    if (!editValue.trim()) return;
    const updated = [...items];
    updated[editIndex] = editValue;
    setItems(updated);
    setEditIndex(null);
    setEditValue("");
  };

  return (
    <>
      <Particles />

      <div className="sao-bg">
        <div className="sao-panel">
          <div className="header">
            <img src="/kirito.png" alt="Kirito" className="kirito-logo" />
            <h1 className="title glow-text">CRUD APP MODERN</h1>
          </div>

          <div className="input-row">
            <input
              type="text"
              className="anime-input glow-input"
              value={newItem}
              onChange={(e) => setNewItem(e.target.value)}
              placeholder="Masukkan item baru..."
            />
            <button className="btn-add glow-btn" onClick={addItem}>
              ADD
            </button>
          </div>

          <div className="list-area">
            {items.map((item, index) => (
              <div key={index} className="sao-list glow-panel">
                {editIndex === index ? (
                  <input
                    type="text"
                    className="anime-input small glow-input"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                  />
                ) : (
                  <span className="item-text glow-text">{item}</span>
                )}

                <div className="btn-group">
                  {editIndex === index ? (
                    <button className="btn-sao glow-btn" onClick={saveEdit}>
                      Save
                    </button>
                  ) : (
                    <button
                      className="btn-blue glow-btn"
                      onClick={() => startEdit(index)}
                    >
                      Edit
                    </button>
                  )}
                  <button
                    className="btn-red glow-btn"
                    onClick={() => deleteItem(index)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
