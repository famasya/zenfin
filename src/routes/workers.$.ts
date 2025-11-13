import { createFileRoute } from "@tanstack/react-router";
import { Elysia } from "elysia";
import { background } from "elysia-background";

const backgroundTask = async () => {
	console.log("background task");
	await new Promise((resolve) => setTimeout(resolve, 5000));
	console.log("background task done");
};

const app = new Elysia({
	prefix: "/workers",
})
	.use(background())
	.get("/background-test", ({ backgroundTasks }) => {
		backgroundTasks.addTask(backgroundTask);
		return "background task added";
	})
	.get("/", () => ({
		status: "ok",
		date: new Date(),
	}));

const handle = ({ request }: { request: Request }) => app.fetch(request);

export const Route = createFileRoute("/workers/$")({
	server: {
		handlers: {
			GET: handle,
			POST: handle,
		},
	},
});
