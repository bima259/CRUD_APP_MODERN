import { renderHook, act } from "@testing-library/react";
import useContacts from "./useContacts";

beforeEach(() => {
  localStorage.clear();
  jest.restoreAllMocks();
});

describe("useContacts", () => {
  describe("initialization", () => {
    it("starts with empty items when localStorage is empty", () => {
      const { result } = renderHook(() => useContacts());
      expect(result.current.items).toEqual([]);
      expect(result.current.form).toEqual({ id: null, name: "", email: "" });
      expect(result.current.query).toBe("");
      expect(result.current.isEditing).toBe(false);
      expect(result.current.error).toBe("");
    });

    it("loads items from localStorage on init", () => {
      const saved = [{ id: "1", name: "Alice", email: "alice@test.com" }];
      localStorage.setItem("crud_contacts_v1", JSON.stringify(saved));

      const { result } = renderHook(() => useContacts());
      expect(result.current.items).toEqual(saved);
    });

    it("returns empty array when localStorage contains invalid JSON", () => {
      localStorage.setItem("crud_contacts_v1", "not-json");

      const { result } = renderHook(() => useContacts());
      expect(result.current.items).toEqual([]);
    });
  });

  describe("save (create)", () => {
    it("adds a new contact with a generated id", () => {
      const { result } = renderHook(() => useContacts());

      act(() => {
        result.current.setForm({ id: null, name: "Bob", email: "bob@test.com" });
      });

      act(() => {
        result.current.save({ preventDefault: jest.fn() });
      });

      expect(result.current.items).toHaveLength(1);
      expect(result.current.items[0].name).toBe("Bob");
      expect(result.current.items[0].email).toBe("bob@test.com");
      expect(result.current.items[0].id).toBeDefined();
      expect(result.current.form).toEqual({ id: null, name: "", email: "" });
    });

    it("prepends new items to the list", () => {
      const { result } = renderHook(() => useContacts());

      act(() => {
        result.current.setForm({ id: null, name: "First", email: "first@test.com" });
      });
      act(() => {
        result.current.save({ preventDefault: jest.fn() });
      });
      act(() => {
        result.current.setForm({ id: null, name: "Second", email: "second@test.com" });
      });
      act(() => {
        result.current.save({ preventDefault: jest.fn() });
      });

      expect(result.current.items[0].name).toBe("Second");
      expect(result.current.items[1].name).toBe("First");
    });

    it("sets error when name is empty", () => {
      const { result } = renderHook(() => useContacts());

      act(() => {
        result.current.setForm({ id: null, name: "", email: "a@b.com" });
      });
      act(() => {
        result.current.save({ preventDefault: jest.fn() });
      });

      expect(result.current.error).toBe("Nama dan email harus diisi.");
      expect(result.current.items).toHaveLength(0);
    });

    it("sets error when email is empty", () => {
      const { result } = renderHook(() => useContacts());

      act(() => {
        result.current.setForm({ id: null, name: "Bob", email: "  " });
      });
      act(() => {
        result.current.save({ preventDefault: jest.fn() });
      });

      expect(result.current.error).toBe("Nama dan email harus diisi.");
      expect(result.current.items).toHaveLength(0);
    });
  });

  describe("save (update)", () => {
    it("updates an existing contact when editing", () => {
      const existing = [{ id: "1", name: "Alice", email: "alice@test.com" }];
      localStorage.setItem("crud_contacts_v1", JSON.stringify(existing));

      const { result } = renderHook(() => useContacts());

      act(() => {
        result.current.editItem(existing[0]);
      });

      expect(result.current.isEditing).toBe(true);
      expect(result.current.form).toEqual(existing[0]);

      act(() => {
        result.current.setForm({ id: "1", name: "Alice Updated", email: "alice2@test.com" });
      });
      act(() => {
        result.current.save({ preventDefault: jest.fn() });
      });

      expect(result.current.items[0].name).toBe("Alice Updated");
      expect(result.current.items[0].email).toBe("alice2@test.com");
      expect(result.current.isEditing).toBe(false);
      expect(result.current.form).toEqual({ id: null, name: "", email: "" });
    });
  });

  describe("editItem", () => {
    it("populates form and sets editing mode", () => {
      const { result } = renderHook(() => useContacts());
      const item = { id: "42", name: "Test", email: "test@t.com" };

      act(() => {
        result.current.editItem(item);
      });

      expect(result.current.form).toEqual(item);
      expect(result.current.isEditing).toBe(true);
    });
  });

  describe("deleteItem", () => {
    it("removes an item when confirm returns true", () => {
      window.confirm = jest.fn(() => true);
      const saved = [
        { id: "1", name: "A", email: "a@t.com" },
        { id: "2", name: "B", email: "b@t.com" },
      ];
      localStorage.setItem("crud_contacts_v1", JSON.stringify(saved));

      const { result } = renderHook(() => useContacts());

      act(() => {
        result.current.deleteItem("1");
      });

      expect(result.current.items).toHaveLength(1);
      expect(result.current.items[0].id).toBe("2");
    });

    it("does not remove item when confirm returns false", () => {
      window.confirm = jest.fn(() => false);
      const saved = [{ id: "1", name: "A", email: "a@t.com" }];
      localStorage.setItem("crud_contacts_v1", JSON.stringify(saved));

      const { result } = renderHook(() => useContacts());

      act(() => {
        result.current.deleteItem("1");
      });

      expect(result.current.items).toHaveLength(1);
    });

    it("resets form when the item being edited is deleted", () => {
      window.confirm = jest.fn(() => true);
      const saved = [{ id: "1", name: "A", email: "a@t.com" }];
      localStorage.setItem("crud_contacts_v1", JSON.stringify(saved));

      const { result } = renderHook(() => useContacts());

      act(() => {
        result.current.editItem(saved[0]);
      });

      expect(result.current.isEditing).toBe(true);

      act(() => {
        result.current.deleteItem("1");
      });

      expect(result.current.form).toEqual({ id: null, name: "", email: "" });
      expect(result.current.isEditing).toBe(false);
    });
  });

  describe("filtering", () => {
    it("filters items by name", () => {
      const saved = [
        { id: "1", name: "Alice", email: "alice@t.com" },
        { id: "2", name: "Bob", email: "bob@t.com" },
      ];
      localStorage.setItem("crud_contacts_v1", JSON.stringify(saved));

      const { result } = renderHook(() => useContacts());

      act(() => {
        result.current.setQuery("ali");
      });

      expect(result.current.filtered).toHaveLength(1);
      expect(result.current.filtered[0].name).toBe("Alice");
    });

    it("filters items by email", () => {
      const saved = [
        { id: "1", name: "Alice", email: "alice@t.com" },
        { id: "2", name: "Bob", email: "bob@t.com" },
      ];
      localStorage.setItem("crud_contacts_v1", JSON.stringify(saved));

      const { result } = renderHook(() => useContacts());

      act(() => {
        result.current.setQuery("bob@");
      });

      expect(result.current.filtered).toHaveLength(1);
      expect(result.current.filtered[0].name).toBe("Bob");
    });

    it("returns all items when query is empty", () => {
      const saved = [
        { id: "1", name: "Alice", email: "alice@t.com" },
        { id: "2", name: "Bob", email: "bob@t.com" },
      ];
      localStorage.setItem("crud_contacts_v1", JSON.stringify(saved));

      const { result } = renderHook(() => useContacts());
      expect(result.current.filtered).toHaveLength(2);
    });

    it("is case-insensitive", () => {
      const saved = [{ id: "1", name: "Alice", email: "alice@t.com" }];
      localStorage.setItem("crud_contacts_v1", JSON.stringify(saved));

      const { result } = renderHook(() => useContacts());

      act(() => {
        result.current.setQuery("ALICE");
      });

      expect(result.current.filtered).toHaveLength(1);
    });
  });

  describe("localStorage persistence", () => {
    it("saves items to localStorage when they change", () => {
      const { result } = renderHook(() => useContacts());

      act(() => {
        result.current.setForm({ id: null, name: "Bob", email: "bob@test.com" });
      });
      act(() => {
        result.current.save({ preventDefault: jest.fn() });
      });

      const stored = JSON.parse(localStorage.getItem("crud_contacts_v1"));
      expect(stored).toHaveLength(1);
      expect(stored[0].name).toBe("Bob");
    });
  });
});
