import { randomUUID } from "node:crypto";

export function generateOrderNumber() {
  return `ZV-${randomUUID().replaceAll("-", "").toUpperCase()}`;
}