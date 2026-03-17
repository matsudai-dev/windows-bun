import { Hono } from "hono";

const route = new Hono().get("/", (c) => c.text("Hello, World!"));

export default route;
