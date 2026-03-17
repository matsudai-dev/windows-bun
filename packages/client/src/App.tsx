import { Route, Routes } from "react-router";
import Bun from "./pages/Bun";
import Home from "./pages/Home";

export default function App() {
	return (
		<Routes>
			<Route path="/" element={<Home />} />
			<Route path="/bun" element={<Bun />} />
		</Routes>
	);
}
