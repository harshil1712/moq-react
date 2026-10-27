import { useEffect, useRef, useState } from "react";
import "@moq/watch/element";
import "@moq/watch/ui";
import type MoqWatch from "@moq/watch/element";
import { CLOUDFLARE_RELAY_URL, type ConnectionStatus } from "../moq";

export function Viewer() {
	const [room, setRoom] = useState("demo-room");
	const [isConnected, setIsConnected] = useState(false);
	const [connectionStatus, setConnectionStatus] =
		useState<ConnectionStatus>("disconnected");
	const watchRef = useRef<MoqWatch>(null);

	const broadcastPath = `${room.trim()}/broadcast.hang`;

	useEffect(() => {
		const watch = watchRef.current;
		if (!isConnected || !watch) return;

		watch.url = CLOUDFLARE_RELAY_URL;
		const unsubscribe = watch.connection.status.watch(setConnectionStatus);
		return () => {
			unsubscribe();
			watch.url = undefined;
		};
	}, [isConnected]);

	function toggleConnection() {
		if (isConnected) {
			setIsConnected(false);
			setConnectionStatus("disconnected");
			return;
		}

		setConnectionStatus("connecting");
		setIsConnected(true);
	}

	const statusText =
		connectionStatus === "connected"
			? "TRANSPORT READY"
			: connectionStatus === "connecting"
				? "CONNECTING"
				: "DISCONNECTED";

	return (
		<div className="viewer">
			<div className="panel-header">
				<h2>Watch Live</h2>
				<div className="status-indicator">
					<span
						className={`status-dot ${connectionStatus === "connected" ? "live" : "offline"}`}
					/>
					<span className="status-text">{statusText}</span>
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
					disabled={!isConnected && !room.trim()}
				>
					{isConnected ? "Disconnect" : "Connect"}
				</button>
			</div>

			{isConnected && (
				<div className="player-container">
					<div className="broadcast-info">
						<p>
							<strong>Relay:</strong> {CLOUDFLARE_RELAY_URL}
						</p>
						<p>
							<strong>Broadcast:</strong> {broadcastPath}
						</p>
					</div>
					<moq-watch-ui>
						<moq-watch
							ref={watchRef}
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
