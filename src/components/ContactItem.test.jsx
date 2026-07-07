import { render, screen, fireEvent } from "@testing-library/react";
import ContactItem from "./ContactItem";

describe("ContactItem", () => {
  const item = { id: "1", name: "Alice", email: "alice@test.com" };
  const defaultProps = {
    item,
    editItem: jest.fn(),
    deleteItem: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders the contact name", () => {
    render(<ContactItem {...defaultProps} />);
    expect(screen.getByText("Alice")).toBeInTheDocument();
  });

  it("renders the contact email", () => {
    render(<ContactItem {...defaultProps} />);
    expect(screen.getByText("alice@test.com")).toBeInTheDocument();
  });

  it("renders Edit and Hapus buttons", () => {
    render(<ContactItem {...defaultProps} />);
    expect(screen.getByText("Edit")).toBeInTheDocument();
    expect(screen.getByText("Hapus")).toBeInTheDocument();
  });

  it("calls editItem with the item when Edit is clicked", () => {
    render(<ContactItem {...defaultProps} />);
    fireEvent.click(screen.getByText("Edit"));
    expect(defaultProps.editItem).toHaveBeenCalledWith(item);
  });

  it("calls deleteItem with the item id when Hapus is clicked", () => {
    render(<ContactItem {...defaultProps} />);
    fireEvent.click(screen.getByText("Hapus"));
    expect(defaultProps.deleteItem).toHaveBeenCalledWith("1");
  });
});
