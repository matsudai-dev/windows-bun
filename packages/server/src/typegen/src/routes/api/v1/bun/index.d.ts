declare const route: import("hono/hono-base").HonoBase<
	import("hono/types").BlankEnv,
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
	"/",
	"/"
>;
export default route;
