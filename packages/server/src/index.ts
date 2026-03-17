/// <reference path="./vite-env.d.ts" />

import { Hono } from "hono";
import index from "@/routes";
import apiV1Bun from "@/routes/api/v1/bun";

const app = new Hono().route("/", index).route("/api/v1/bun", apiV1Bun);

export type AppType = typeof app;
export default app;
