export default function ContactItem({ item, editItem, deleteItem }) {
return (
<div className="flex items-center justify-between gap-4 rounded-lg border p-3">
<div>
<div className="font-semibold">{item.name}</div>
<div className="text-xs text-gray-500">{item.email}</div>
</div>


<div className="flex items-center gap-2">
<button onClick={() => editItem(item)} className="rounded-md border px-3 py-1 text-sm">Edit</button>
<button onClick={() => deleteItem(item.id)} className="rounded-md border px-3 py-1 text-sm text-red-600">Hapus</button>
</div>
</div>
);
}