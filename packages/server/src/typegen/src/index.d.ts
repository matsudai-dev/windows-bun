declare const app: import("hono/hono-base").HonoBase<
	import("hono/types").BlankEnv,
	| import("hono/types").BlankSchema
	| import("hono/types").MergeSchemaPath<
			{
				"/": {
					$get: {
						input: {};
						output: "Hello, World!";
						outputFormat: "text";
						status: import("hono/utils/http-status").ContentfulStatusCode;
					};
				};
			},
			"/"
	  >
	| import("hono/types").MergeSchemaPath<
			{
				"/": {
					$get: {
						input: {};
						output: {
							message: string;
						};
						outputFormat: "json";
						status: import("hono/utils/http-status").ContentfulStatusCode;
					};
				};
			},
			"/api/v1/bun"
	  >,
	"/",
	"/"
>;
export type AppType = typeof app;
export default app;
