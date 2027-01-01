import React from "react";
import { render, fireEvent, screen } from "@testing-library/react";
import { ForecastApp } from "../src/ForecastApp.jsx";

test("generates deterministic forecast when Math.random is mocked", () => {
  jest.spyOn(Math, "random").mockReturnValue(0); // forces index 0
  render(<ForecastApp />);
  const button = screen.getByText("Generate Forecast");
  fireEvent.click(button);
  expect(screen.getByText("Acid rain ☔️ - Stay indoors")).toBeInTheDocument();
  Math.random.mockRestore();
});
