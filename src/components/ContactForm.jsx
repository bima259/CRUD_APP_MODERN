import { emptyContact } from "../utils/contact";


export default function ContactForm({ form, error, isEditing, setForm, setIsEditing, save }) {
return (
<div className="rounded-2xl bg-white p-4 shadow-sm">
<h2 className="font-semibold mb-3">{isEditing ? "Edit Contact" : "Tambah Contact"}</h2>


<form onSubmit={save} className="space-y-3">
<div>
<label className="text-sm block mb-1">Nama</label>
<input
value={form.name}
onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
className="w-full rounded-md border px-3 py-2 text-sm"
/>
</div>


<div>
<label className="text-sm block mb-1">Email</label>
<input
value={form.email}
onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
className="w-full rounded-md border px-3 py-2 text-sm"
/>
</div>


{error && <div className="text-sm text-red-600">{error}</div>}


<div className="flex gap-2">
<button type="submit" className="rounded-xl bg-blue-600 px-4 py-2 text-white text-sm">
{isEditing ? "Simpan" : "Tambah"}
</button>
<button
type="button"
onClick={() => {
setForm(emptyContact());
setIsEditing(false);
}}
className="rounded-xl border px-4 py-2 text-sm"
>
Reset
</button>
</div>
</form>
</div>
);
}