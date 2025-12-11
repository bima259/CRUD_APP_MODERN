import ContactItem from "./ContactItem";


export default function ContactList({ filtered, items, query, setQuery, editItem, deleteItem, setItems }) {
return (
<div className="rounded-2xl bg-white p-4 shadow-sm">
<div className="flex items-center justify-between mb-4">
<h2 className="font-semibold">Daftar Contacts ({items.length})</h2>


<div className="flex items-center gap-2">
<input
value={query}
onChange={(e) => setQuery(e.target.value)}
placeholder="Cari..."
className="rounded-md border px-3 py-2 text-sm"
/>


<button
onClick={() => setItems((p) => [
{ id: Date.now()+"a", name: "Bima Rafiansyah", email: "bima@example.com" },
{ id: Date.now()+"b", name: "Sakura Tanaka", email: "sakura@example.com" },
...p,
])}
className="rounded-xl border px-3 py-2 text-sm"
>
Seed
</button>


<button
onClick={() => {
if (!confirm("Hapus semua?")) return;
setItems([]);
}}
className="rounded-xl border px-3 py-2 text-sm text-red-600"
>
Clear All
</button>
</div>
</div>


<div className="space-y-3">
{filtered.length === 0 ? (
<div className="text-sm text-gray-500">Tidak ada data.</div>
) : (
filtered.map((it) => (
<ContactItem key={it.id} item={it} editItem={editItem} deleteItem={deleteItem} />
))
)}
</div>
</div>
);
}