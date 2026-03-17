import type { AppType } from "@windows-bun/server";
import { hc } from "hono/client";
import { ENV_API_BASE_URL } from "@/consts";

export const apiClient = hc<AppType>(ENV_API_BASE_URL).api;
