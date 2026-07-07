import { useEffect, useState } from "react";


export default function useContacts() {
const [items, setItems] = useState(() => {
try {
const raw = localStorage.getItem("crud_contacts_v1");
return raw ? JSON.parse(raw) : [];
} catch (err) {
console.error("Failed to read contacts from localStorage:", err);
return [];
}
});


const [form, setForm] = useState({ id: null, name: "", email: "" });
const [query, setQuery] = useState("");
const [isEditing, setIsEditing] = useState(false);
const [error, setError] = useState("");


useEffect(() => {
try {
localStorage.setItem("crud_contacts_v1", JSON.stringify(items));
} catch (err) {
console.error("Failed to persist contacts to localStorage:", err);
// Only runs in the rare persistence-failure path, so no cascading-render concern.
// eslint-disable-next-line react-hooks/set-state-in-effect
setError("Gagal menyimpan data. Penyimpanan mungkin penuh atau tidak tersedia.");
}
}, [items]);


function save(e) {
e.preventDefault();
setError("");


if (!form.name.trim() || !form.email.trim()) {
setError("Nama dan email harus diisi.");
return;
}


if (isEditing) {
setItems((prev) => prev.map((p) => (p.id === form.id ? { ...form } : p)));
setIsEditing(false);
} else {
const newItem = { ...form, id: Date.now().toString() };
setItems((prev) => [newItem, ...prev]);
}


setForm({ id: null, name: "", email: "" });
}


function editItem(item) {
setForm(item);
setIsEditing(true);
}


function deleteItem(id) {
if (!confirm("Hapus item ini?")) return;
setItems((prev) => prev.filter((p) => p.id !== id));


if (form.id === id) {
setForm({ id: null, name: "", email: "" });
setIsEditing(false);
}
}


const filtered = items.filter((it) => {
const q = query.toLowerCase();
return it.name.toLowerCase().includes(q) || it.email.toLowerCase().includes(q);
});


return {
items,
form,
query,
filtered,
error,
isEditing,
setQuery,
setForm,
setIsEditing,
save,
editItem,
deleteItem,
setItems,
};
}