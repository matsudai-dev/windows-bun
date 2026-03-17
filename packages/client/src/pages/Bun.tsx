import { Suspense, use, useState } from "react";
import { apiClient } from "@/utils/api-client";

async function fetchBun(): Promise<string> {
	const response = await apiClient.v1.bun.$get();
	if (!response.ok) {
		throw new Error(`${response.status} ${response.statusText}`);
	}
	const data = await response.json();
	return data.message;
}

function BunMessage({ promise }: { promise: Promise<string> }) {
	const message = use(promise);
	return <p>{message}</p>;
}

export default function Bun() {
	const [promise, setPromise] = useState<Promise<string> | null>(null);

	return (
		<>
			<button type="button" onClick={() => setPromise(fetchBun())}>
				Fetch
			</button>
			{promise && (
				<Suspense fallback={<p>読み込み中…</p>}>
					<BunMessage promise={promise} />
				</Suspense>
			)}
		</>
	);
}
