import { CSSProperties, useMemo } from "react"
import { StepperArrowCustom } from "./StepperArrowCustom"
import { TArrowComponentProps } from "./stepper.custom-components.types"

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

	const ArrowContent = useMemo(() => {
		return (innerprops: TArrowComponentProps<any>) => {
			if (innerprops.arrow_pointing === "none") return null
			const l = width / -2
			const t = height / -2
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
		}
	}, [width, height])

	return <StepperArrowCustom>{ArrowContent}</StepperArrowCustom>
}
