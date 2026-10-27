import { useEffect, useRef, useState } from "react";
import "@moq/publish/element";
import "@moq/publish/ui";
import type MoqPublish from "@moq/publish/element";
import { CLOUDFLARE_RELAY_URL, type ConnectionStatus } from "../moq";

export function Broadcaster() {
	const [room, setRoom] = useState("demo-room");
	const [isLive, setIsLive] = useState(false);
	const [connectionStatus, setConnectionStatus] =
		useState<ConnectionStatus>("disconnected");
	const [source, setSource] = useState<"camera" | "screen">("camera");
	const publishRef = useRef<MoqPublish>(null);

	const broadcastPath = `${room.trim()}/broadcast.hang`;

	useEffect(() => {
		const publish = publishRef.current;
		if (!isLive || !publish) return;

		publish.url = CLOUDFLARE_RELAY_URL;
		const unsubscribe = publish.connection.status.watch(setConnectionStatus);
		return () => {
			unsubscribe();
			publish.url = undefined;
		};
	}, [isLive]);

	function toggleBroadcast() {
		if (isLive) {
			setIsLive(false);
			setConnectionStatus("disconnected");
			return;
		}

		setConnectionStatus("connecting");
		setIsLive(true);
	}

	const statusText =
		connectionStatus === "connected"
			? "TRANSPORT READY"
			: connectionStatus === "connecting"
				? "CONNECTING"
				: "OFFLINE";

	return (
		<div className="broadcaster">
			<div className="panel-header">
				<h2>Broadcast Live</h2>
				<div className="status-indicator">
					<span
						className={`status-dot ${connectionStatus === "connected" ? "live" : "offline"}`}
					/>
					<span className="status-text">{statusText}</span>
				</div>
			</div>

			<div className="controls">
				<div className="field">
					<label htmlFor="room-name">Room Name</label>
					<input
						id="room-name"
						type="text"
						value={room}
						onChange={(e) => setRoom(e.target.value)}
						disabled={isLive}
						placeholder="Enter room name"
					/>
				</div>

				<div className="field">
					<label htmlFor="source-select">Source</label>
					<select
						id="source-select"
						value={source}
						onChange={(e) =>
							setSource(e.target.value as "camera" | "screen")
						}
						disabled={isLive}
					>
						<option value="camera">Camera + Microphone</option>
						<option value="screen">Screen Share</option>
					</select>
				</div>

				<button
					type="button"
					className={`action-btn ${isLive ? "stop" : "start"}`}
					onClick={toggleBroadcast}
					disabled={!isLive && !room.trim()}
				>
					{isLive ? "Stop Broadcast" : "Start Broadcast"}
				</button>
			</div>

			{isLive && (
				<div className="preview-container">
					<div className="broadcast-info">
						<p>
							<strong>Relay:</strong> {CLOUDFLARE_RELAY_URL}
						</p>
						<p>
							<strong>Broadcast:</strong> {broadcastPath}
						</p>
					</div>
					<moq-publish-ui>
						<moq-publish
							ref={publishRef}
							name={broadcastPath}
							source={source}
						>
							<video
								muted
								autoPlay
								playsInline
								className="preview-video"
							/>
						</moq-publish>
					</moq-publish-ui>
				</div>
			)}
		</div>
	);
}
