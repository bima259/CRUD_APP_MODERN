import { render, screen, fireEvent } from "@testing-library/react";
import ContactList from "./ContactList";

describe("ContactList", () => {
  const items = [
    { id: "1", name: "Alice", email: "alice@test.com" },
    { id: "2", name: "Bob", email: "bob@test.com" },
  ];

  const defaultProps = {
    filtered: items,
    items,
    query: "",
    setQuery: jest.fn(),
    editItem: jest.fn(),
    deleteItem: jest.fn(),
    setItems: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders the heading with item count", () => {
    render(<ContactList {...defaultProps} />);
    expect(screen.getByText("Daftar Contacts (2)")).toBeInTheDocument();
  });

  it("renders all filtered contacts", () => {
    render(<ContactList {...defaultProps} />);
    expect(screen.getByText("Alice")).toBeInTheDocument();
    expect(screen.getByText("Bob")).toBeInTheDocument();
  });

  it("renders empty state when no filtered items", () => {
    render(<ContactList {...defaultProps} filtered={[]} />);
    expect(screen.getByText("Tidak ada data.")).toBeInTheDocument();
  });

  it("renders the search input", () => {
    render(<ContactList {...defaultProps} />);
    expect(screen.getByPlaceholderText("Cari...")).toBeInTheDocument();
  });

  it("calls setQuery when search input changes", () => {
    render(<ContactList {...defaultProps} />);
    fireEvent.change(screen.getByPlaceholderText("Cari..."), {
      target: { value: "alice" },
    });
    expect(defaultProps.setQuery).toHaveBeenCalledTimes(1);
  });

  it("renders Seed button", () => {
    render(<ContactList {...defaultProps} />);
    expect(screen.getByText("Seed")).toBeInTheDocument();
  });

  it("calls setItems when Seed is clicked", () => {
    render(<ContactList {...defaultProps} />);
    fireEvent.click(screen.getByText("Seed"));
    expect(defaultProps.setItems).toHaveBeenCalledTimes(1);
  });

  it("renders Clear All button", () => {
    render(<ContactList {...defaultProps} />);
    expect(screen.getByText("Clear All")).toBeInTheDocument();
  });

  it("calls setItems with empty array when Clear All is confirmed", () => {
    window.confirm = jest.fn(() => true);
    render(<ContactList {...defaultProps} />);
    fireEvent.click(screen.getByText("Clear All"));
    expect(defaultProps.setItems).toHaveBeenCalledWith([]);
  });

  it("does not clear items when Clear All is cancelled", () => {
    window.confirm = jest.fn(() => false);
    render(<ContactList {...defaultProps} />);
    fireEvent.click(screen.getByText("Clear All"));
    expect(defaultProps.setItems).not.toHaveBeenCalled();
  });

  it("passes editItem and deleteItem to ContactItem", () => {
    render(<ContactList {...defaultProps} />);
    // Click Edit on first item
    const editButtons = screen.getAllByText("Edit");
    fireEvent.click(editButtons[0]);
    expect(defaultProps.editItem).toHaveBeenCalledWith(items[0]);
  });

  it("displays correct count even when filtered list differs", () => {
    render(
      <ContactList
        {...defaultProps}
        filtered={[items[0]]}
      />
    );
    // Count shows total items, not filtered
    expect(screen.getByText("Daftar Contacts (2)")).toBeInTheDocument();
    // But only one item is rendered
    expect(screen.getByText("Alice")).toBeInTheDocument();
    expect(screen.queryByText("Bob")).not.toBeInTheDocument();
  });
});
