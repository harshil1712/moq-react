import { useState, useCallback } from "react";
import "@moq/publish/element";
import "@moq/publish/ui";

const RELAY_URL = "https://draft-14.cloudflare.mediaoverquic.com";

export function Broadcaster() {
	const [room, setRoom] = useState("demo-room");
	const [isLive, setIsLive] = useState(false);
	const [source, setSource] = useState<"camera" | "screen">("camera");

	const toggleBroadcast = useCallback(() => {
		setIsLive((prev) => !prev);
	}, []);

	const broadcastPath = `${room}/broadcast.hang`;

	return (
		<div className="broadcaster">
			<div className="panel-header">
				<h2>Broadcast Live</h2>
				<div className="status-indicator">
					<span
						className={`status-dot ${isLive ? "live" : "offline"}`}
					/>
					<span className="status-text">
						{isLive ? "LIVE" : "OFFLINE"}
					</span>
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
				>
					{isLive ? "Stop Broadcast" : "Start Broadcast"}
				</button>
			</div>

			{isLive && (
				<div className="preview-container">
					<div className="broadcast-info">
						<p>
							<strong>Relay:</strong> {RELAY_URL}
						</p>
						<p>
							<strong>Broadcast:</strong> {broadcastPath}
						</p>
					</div>
					<moq-publish-ui>
						<moq-publish
							url={RELAY_URL}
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
