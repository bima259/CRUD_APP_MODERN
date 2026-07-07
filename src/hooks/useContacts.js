import { useState } from "react";
import useLocalStorage from "./useLocalStorage";
import { emptyContact, matchesQuery } from "../utils/contact";


export default function useContacts() {
const [items, setItems] = useLocalStorage("crud_contacts_v1", []);


const [form, setForm] = useState(emptyContact());
const [query, setQuery] = useState("");
const [isEditing, setIsEditing] = useState(false);
const [error, setError] = useState("");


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


setForm(emptyContact());
}


function editItem(item) {
setForm(item);
setIsEditing(true);
}


function deleteItem(id) {
if (!confirm("Hapus item ini?")) return;
setItems((prev) => prev.filter((p) => p.id !== id));


if (form.id === id) {
setForm(emptyContact());
setIsEditing(false);
}
}


const filtered = items.filter((it) => matchesQuery(it, query));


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