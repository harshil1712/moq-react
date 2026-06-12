import { useState, useCallback } from "react";
import "@moq/watch/element";
import "@moq/watch/ui";

const RELAY_URL = "https://draft-14.cloudflare.mediaoverquic.com";

export function Viewer() {
	const [room, setRoom] = useState("demo-room");
	const [isConnected, setIsConnected] = useState(false);

	const toggleConnection = useCallback(() => {
		setIsConnected((prev) => !prev);
	}, []);

	const broadcastPath = `${room}/broadcast.hang`;

	return (
		<div className="viewer">
			<div className="panel-header">
				<h2>Watch Live</h2>
				<div className="status-indicator">
					<span
						className={`status-dot ${isConnected ? "live" : "offline"}`}
					/>
					<span className="status-text">
						{isConnected ? "CONNECTED" : "DISCONNECTED"}
					</span>
				</div>
			</div>

			<div className="controls">
				<div className="field">
					<label htmlFor="watch-room">Room Name</label>
					<input
						id="watch-room"
						type="text"
						value={room}
						onChange={(e) => setRoom(e.target.value)}
						disabled={isConnected}
						placeholder="Enter room name"
					/>
				</div>

				<button
					type="button"
					className={`action-btn ${isConnected ? "stop" : "start"}`}
					onClick={toggleConnection}
				>
					{isConnected ? "Disconnect" : "Connect"}
				</button>
			</div>

			{isConnected && (
				<div className="player-container">
					<div className="broadcast-info">
						<p>
							<strong>Relay:</strong> {RELAY_URL}
						</p>
						<p>
							<strong>Broadcast:</strong> {broadcastPath}
						</p>
					</div>
					<moq-watch-ui>
						<moq-watch
							url={RELAY_URL}
							name={broadcastPath}
							className="moq-player"
						>
							<canvas className="player-canvas" />
						</moq-watch>
					</moq-watch-ui>
				</div>
			)}
		</div>
	);
}
