import { findAllUsers } from "./users.model.js";

export function listUsers() {
  return findAllUsers();
}