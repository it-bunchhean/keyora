import assert from "node:assert/strict";
import test from "node:test";
import authSchema from "./auth.schema";

test("registration accepts valid account details", () => {
  const result = authSchema.register.safeParse({
    first_name: "Ada",
    last_name: "Lovelace",
    username: "ada_lovelace",
    email: "ada@example.com",
    password: "StrongPass1!",
    password_confirmation: "StrongPass1!",
  });
  assert.equal(result.success, true);
});

test("registration rejects mismatched password confirmation", () => {
  const result = authSchema.register.safeParse({
    first_name: "Ada",
    last_name: "Lovelace",
    username: "ada_lovelace",
    email: "ada@example.com",
    password: "StrongPass1!",
    password_confirmation: "DifferentPass2!",
  });
  assert.equal(result.success, false);
});

test("login rejects malformed email", () => {
  const result = authSchema.login.safeParse({ email: "invalid", password: "anything" });
  assert.equal(result.success, false);
});
