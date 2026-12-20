import { render, screen, fireEvent } from "@testing-library/react";
import ColorModeProvider, { useColorMode } from "./ColorModeProvider";

function Probe() {
  const { mode, toggleColorMode } = useColorMode();
  return <button onClick={toggleColorMode}>{mode}</button>;
}

test("toggles between light and dark mode", () => {
  localStorage.clear();
  render(
    <ColorModeProvider>
      <Probe />
    </ColorModeProvider>
  );
  const button = screen.getByRole("button");
  expect(button).toHaveTextContent("light");
  fireEvent.click(button);
  expect(button).toHaveTextContent("dark");
});