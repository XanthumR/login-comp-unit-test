import { render, screen, fireEvent } from "@testing-library/vue";
import { describe, it, expect } from "vitest";
import Login from "../components/Login.vue";

describe("Login.vue", () => {
  it("shows error if fields are empty", async () => {
    render(Login);

    const button = screen.getByText("Login");
    await fireEvent.click(button);

    expect(screen.getByText("Username and password required!")).toBeTruthy();
  });

  it("clears error when both fields are filled", async () => {
    render(Login);

    const username = screen.getByPlaceholderText("Username");
    const password = screen.getByPlaceholderText("Password");
    const button = screen.getByText("Login");

    await fireEvent.update(username, "ridvan");
    await fireEvent.update(password, "123456");
    await fireEvent.click(button);

    expect(screen.queryByText("Username and password required!")).toBeNull();
  });
});
