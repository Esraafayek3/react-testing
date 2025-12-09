import { render, screen, fireEvent } from "@testing-library/react";
import Counter from "./Counter";

describe("Counter Component", () => {
  test("renders title and initial count", () => {
    render(<Counter />);

    expect(screen.getByTestId("title").textContent).toBe("Counter");
    expect(screen.getByTestId("count").textContent).toBe("Count: 0");
  });

  test("increments count when Increase button is clicked", () => {
    render(<Counter />);

    const incBtn = screen.getByTestId("inc-btn");
    const countText = screen.getByTestId("count");

    fireEvent.click(incBtn);
    expect(countText.textContent).toBe("Count: 1");

    fireEvent.click(incBtn);
    expect(countText.textContent).toBe("Count: 2");
  });

  test("decrements count when Decrease button is clicked", () => {
    render(<Counter />);

    const decBtn = screen.getByTestId("dec-btn");
    const countText = screen.getByTestId("count");

    fireEvent.click(decBtn);
    expect(countText.textContent).toBe("Count: -1");

    fireEvent.click(decBtn);
    expect(countText.textContent).toBe("Count: -2");
  });
});
