import { render, screen, fireEvent } from "@testing-library/react";
import ContactForm from "./ContactForm";

describe("ContactForm", () => {
  const defaultProps = {
    form: { id: null, name: "", email: "" },
    error: "",
    isEditing: false,
    setForm: jest.fn(),
    setIsEditing: jest.fn(),
    save: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders with 'Tambah Contact' heading when not editing", () => {
    render(<ContactForm {...defaultProps} />);
    expect(screen.getByText("Tambah Contact")).toBeInTheDocument();
  });

  it("renders with 'Edit Contact' heading when editing", () => {
    render(<ContactForm {...defaultProps} isEditing={true} />);
    expect(screen.getByText("Edit Contact")).toBeInTheDocument();
  });

  it("renders Nama and Email labels", () => {
    render(<ContactForm {...defaultProps} />);
    expect(screen.getByText("Nama")).toBeInTheDocument();
    expect(screen.getByText("Email")).toBeInTheDocument();
  });

  it("displays the submit button as 'Tambah' when not editing", () => {
    render(<ContactForm {...defaultProps} />);
    expect(screen.getByRole("button", { name: "Tambah" })).toBeInTheDocument();
  });

  it("displays the submit button as 'Simpan' when editing", () => {
    render(<ContactForm {...defaultProps} isEditing={true} />);
    expect(screen.getByRole("button", { name: "Simpan" })).toBeInTheDocument();
  });

  it("displays error message when error prop is set", () => {
    render(<ContactForm {...defaultProps} error="Something went wrong" />);
    expect(screen.getByText("Something went wrong")).toBeInTheDocument();
  });

  it("does not display error message when error prop is empty", () => {
    const { container } = render(<ContactForm {...defaultProps} />);
    expect(container.querySelector(".text-red-600")).not.toBeInTheDocument();
  });

  it("calls save on form submit", () => {
    const save = jest.fn((e) => e.preventDefault());
    render(<ContactForm {...defaultProps} save={save} />);

    fireEvent.submit(screen.getByRole("button", { name: "Tambah" }).closest("form"));
    expect(save).toHaveBeenCalledTimes(1);
  });

  it("calls setForm when name input changes", () => {
    const setForm = jest.fn();
    render(<ContactForm {...defaultProps} setForm={setForm} />);

    const inputs = screen.getAllByDisplayValue("");
    fireEvent.change(inputs[0], { target: { value: "John" } });

    expect(setForm).toHaveBeenCalled();
  });

  it("resets form when Reset button is clicked", () => {
    const setForm = jest.fn();
    const setIsEditing = jest.fn();

    render(
      <ContactForm
        {...defaultProps}
        form={{ id: "1", name: "Test", email: "test@t.com" }}
        isEditing={true}
        setForm={setForm}
        setIsEditing={setIsEditing}
      />
    );

    fireEvent.click(screen.getByText("Reset"));
    expect(setForm).toHaveBeenCalledWith({ id: null, name: "", email: "" });
    expect(setIsEditing).toHaveBeenCalledWith(false);
  });

  it("renders form input values from props", () => {
    render(
      <ContactForm
        {...defaultProps}
        form={{ id: "1", name: "Alice", email: "alice@test.com" }}
      />
    );
    expect(screen.getByDisplayValue("Alice")).toBeInTheDocument();
    expect(screen.getByDisplayValue("alice@test.com")).toBeInTheDocument();
  });
});
