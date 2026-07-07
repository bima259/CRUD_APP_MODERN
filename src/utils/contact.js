// A blank contact used to reset the form to its default state.
export function emptyContact() {
  return { id: null, name: "", email: "" };
}

// Case-insensitive match of a contact against a search query.
export function matchesQuery(contact, query) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return (
    contact.name.toLowerCase().includes(q) ||
    contact.email.toLowerCase().includes(q)
  );
}
