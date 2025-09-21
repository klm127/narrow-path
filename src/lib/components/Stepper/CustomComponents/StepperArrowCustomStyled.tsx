import { CSSProperties } from "react"
import { StepperArrowCustom } from "./StepperArrowCustom"

type TProps = {
	border: CSSProperties["border"]
	backgroundColor: CSSProperties["backgroundColor"]
	size: number
}

type TNProps = Omit<
	CSSProperties,
	"width" | "height" | "left" | "top" | "transform" | "position"
> & {
	width?: number
	height?: number
}

export function StepperArrowCustomStyled(props: TNProps) {
	const { width = 10, height = 10, ...rest } = props

	const l = width / -2
	const t = height / -2

	return (
		<StepperArrowCustom>
			{(innerprops) => {
				if (innerprops.arrow_pointing === "none") return null

				return (
					<div
						style={{
							position: "absolute",
							pointerEvents: "none",
							width: width + "px",
							height: height + "px",
							left: l + "px",
							top: t + "px",
							transform: "rotate(45deg)",
							...rest,
						}}
					></div>
				)
			}}
		</StepperArrowCustom>
	)
}
