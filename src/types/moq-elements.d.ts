import type MoqPublish from "@moq/publish/element";
import type MoqPublishUi from "@moq/publish/ui/element";
import type MoqWatch from "@moq/watch/element";
import type MoqWatchUi from "@moq/watch/ui/element";

interface MoqPublishProps
	extends React.DetailedHTMLProps<
		React.HTMLAttributes<MoqPublish>,
		MoqPublish
	> {
	url?: string;
	name?: string;
	source?: "camera" | "screen" | string;
	muted?: boolean;
	invisible?: boolean;
	preview?: "source" | "encoded" | "none";
	announce?: "always" | "source" | "never";
}

type MoqPublishUiProps = React.DetailedHTMLProps<
	React.HTMLAttributes<MoqPublishUi>,
	MoqPublishUi
>;

interface MoqWatchProps
	extends React.DetailedHTMLProps<
		React.HTMLAttributes<MoqWatch>,
		MoqWatch
	> {
	url?: string;
	name?: string;
	paused?: boolean;
	volume?: number | string;
	muted?: boolean;
	visible?: "never" | "always" | string;
	reload?: boolean;
	latency?: number | string | "real-time";
	"latency-min"?: number | string | "real-time";
	"latency-max"?: number | string | "real-time";
	jitter?: number | string;
	"catalog-format"?: string;
}

type MoqWatchUiProps = React.DetailedHTMLProps<
	React.HTMLAttributes<MoqWatchUi>,
	MoqWatchUi
>;

declare module "react" {
	namespace JSX {
		interface IntrinsicElements {
			"moq-publish": MoqPublishProps;
			"moq-publish-ui": MoqPublishUiProps;
			"moq-watch": MoqWatchProps;
			"moq-watch-ui": MoqWatchUiProps;
		}
	}
}
