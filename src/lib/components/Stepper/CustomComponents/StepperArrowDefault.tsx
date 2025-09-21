import { useEffect, CSSProperties } from "react"
import { TArrowComponentProps } from "./stepper.custom-components.types"

export function StepperArrowDefault(props: TArrowComponentProps<any>) {
	if (props.arrow_pointing === "none") return null

	return (
		<div
			data-arrow-default-content
			style={{
				position: "absolute",
				width: props.padding.w,
				left: props.padding.w / -2,
				height: props.padding.h,
				top: props.padding.h / -2,
				backgroundColor: "black",
				transform: "rotate(45deg)",
			}}
		></div>
	)
}
