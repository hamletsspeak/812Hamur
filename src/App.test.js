import { render, screen, fireEvent } from "@testing-library/react";
import Contact from "./Contact";
import Navbar from "./Navbar";

jest.mock("react-router-dom", () => ({
  useLocation: () => ({ pathname: "/" }),
  useNavigate: () => jest.fn(),
}), { virtual: true });

test("offers direct contact links", () => {
  render(<Contact />);
  expect(screen.getByRole("link", { name: /написать в telegram/i })).toHaveAttribute("href", "https://t.me/hamletsspeak");
  expect(screen.getByRole("link", { name: /написать на почту/i })).toHaveAttribute("href", expect.stringMatching(/^mailto:/));
});

test("mobile menu reports state and closes on Escape", () => {
  render(<Navbar />);
  const toggle = screen.getByRole("button", { name: /открыть меню/i });
  expect(toggle).toHaveAttribute("aria-expanded", "false");
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute("aria-expanded", "true");
  fireEvent.keyDown(document, { key: "Escape" });
  expect(toggle).toHaveAttribute("aria-expanded", "false");
  expect(toggle).toHaveFocus();
});
