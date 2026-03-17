import { Hono } from "hono";
import { ENV_TEST } from "@/consts";

const route = new Hono().get("/", async (c) => {
	return c.json({ message: ENV_TEST });
});

export default route;
