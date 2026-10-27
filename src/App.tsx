import { useState } from "react";
import { Broadcaster } from "./components/Broadcaster";
import { Viewer } from "./components/Viewer";
import "./App.css";

type Mode = "broadcast" | "view";

function App() {
	const [mode, setMode] = useState<Mode>("broadcast");

	return (
		<div className="app">
			<header className="app-header">
				<h1>MoQ Live Broadcast</h1>
				<p className="subtitle">
					Media over QUIC - Draft 14 via Cloudflare
				</p>
				<div className="mode-toggle">
					<button
						type="button"
						className={mode === "broadcast" ? "active" : ""}
						onClick={() => setMode("broadcast")}
					>
						Broadcast
					</button>
					<button
						type="button"
						className={mode === "view" ? "active" : ""}
						onClick={() => setMode("view")}
					>
						Watch
					</button>
				</div>
			</header>

			<main className="app-main">
				<div hidden={mode !== "broadcast"}>
					<Broadcaster />
				</div>
				<div hidden={mode !== "view"}>
					<Viewer />
				</div>
			</main>

			<footer className="app-footer">
				<p>
					Powered by{" "}
					<a
						href="https://moq.dev"
						target="_blank"
						rel="noopener noreferrer"
					>
						MoQ
					</a>{" "}
					and{" "}
					<a
						href="https://www.cloudflare.com"
						target="_blank"
						rel="noopener noreferrer"
					>
						Cloudflare
					</a>
				</p>
			</footer>
		</div>
	);
}

export default App;
