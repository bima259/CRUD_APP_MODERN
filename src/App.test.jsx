import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

// Mock Particles to avoid canvas rendering in tests
jest.mock("./Particles", () => {
  return function MockParticles() {
    return <div data-testid="particles-mock" />;
  };
});

beforeEach(() => {
  localStorage.clear();
});

describe("App", () => {
  it("renders the title", () => {
    render(<App />);
    expect(screen.getByText("CRUD APP MODERN")).toBeInTheDocument();
  });

  it("renders input and ADD button", () => {
    render(<App />);
    expect(screen.getByPlaceholderText("Masukkan item baru...")).toBeInTheDocument();
    expect(screen.getByText("ADD")).toBeInTheDocument();
  });

  describe("addItem", () => {
    it("adds an item when input is non-empty and ADD is clicked", () => {
      render(<App />);
      const input = screen.getByPlaceholderText("Masukkan item baru...");
      fireEvent.change(input, { target: { value: "New Item" } });
      fireEvent.click(screen.getByText("ADD"));

      expect(screen.getByText("New Item")).toBeInTheDocument();
      expect(input.value).toBe("");
    });

    it("does not add an item when input is empty", () => {
      render(<App />);
      fireEvent.click(screen.getByText("ADD"));
      expect(screen.queryByText("Delete")).not.toBeInTheDocument();
    });

    it("does not add an item when input is only whitespace", () => {
      render(<App />);
      const input = screen.getByPlaceholderText("Masukkan item baru...");
      fireEvent.change(input, { target: { value: "   " } });
      fireEvent.click(screen.getByText("ADD"));
      expect(screen.queryByText("Delete")).not.toBeInTheDocument();
    });
  });

  describe("deleteItem", () => {
    it("removes an item when Delete is clicked", () => {
      render(<App />);
      const input = screen.getByPlaceholderText("Masukkan item baru...");

      fireEvent.change(input, { target: { value: "Item to delete" } });
      fireEvent.click(screen.getByText("ADD"));
      expect(screen.getByText("Item to delete")).toBeInTheDocument();

      fireEvent.click(screen.getByText("Delete"));
      expect(screen.queryByText("Item to delete")).not.toBeInTheDocument();
    });
  });

  describe("edit flow", () => {
    it("enters edit mode when Edit is clicked", () => {
      render(<App />);
      const input = screen.getByPlaceholderText("Masukkan item baru...");

      fireEvent.change(input, { target: { value: "Editable item" } });
      fireEvent.click(screen.getByText("ADD"));

      fireEvent.click(screen.getByText("Edit"));
      expect(screen.getByText("Save")).toBeInTheDocument();
    });

    it("saves edited value", () => {
      render(<App />);
      const input = screen.getByPlaceholderText("Masukkan item baru...");

      fireEvent.change(input, { target: { value: "Original" } });
      fireEvent.click(screen.getByText("ADD"));

      fireEvent.click(screen.getByText("Edit"));

      const editInputs = screen.getAllByDisplayValue("Original");
      fireEvent.change(editInputs[0], { target: { value: "Modified" } });
      fireEvent.click(screen.getByText("Save"));

      expect(screen.getByText("Modified")).toBeInTheDocument();
      expect(screen.queryByText("Original")).not.toBeInTheDocument();
    });

    it("does not save when edit value is empty", () => {
      render(<App />);
      const input = screen.getByPlaceholderText("Masukkan item baru...");

      fireEvent.change(input, { target: { value: "Original" } });
      fireEvent.click(screen.getByText("ADD"));
      fireEvent.click(screen.getByText("Edit"));

      const editInputs = screen.getAllByDisplayValue("Original");
      fireEvent.change(editInputs[0], { target: { value: "" } });
      fireEvent.click(screen.getByText("Save"));

      // Should still be in edit mode since save was rejected
      expect(screen.getByText("Save")).toBeInTheDocument();
    });
  });

  describe("localStorage", () => {
    it("persists items to localStorage", () => {
      render(<App />);
      const input = screen.getByPlaceholderText("Masukkan item baru...");

      fireEvent.change(input, { target: { value: "Persisted" } });
      fireEvent.click(screen.getByText("ADD"));

      const stored = JSON.parse(localStorage.getItem("sao-items"));
      expect(stored).toContain("Persisted");
    });

    it("loads items from localStorage on mount", () => {
      localStorage.setItem("sao-items", JSON.stringify(["Loaded Item"]));
      render(<App />);
      expect(screen.getByText("Loaded Item")).toBeInTheDocument();
    });
  });
});
