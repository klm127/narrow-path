import { PropsWithChildren, useContext, useMemo } from "react"
import { StepperContext } from "./stepper.context"
import { ScreenTargetsContext } from "../Target/screenTarget.context"
import Popper from "../Popper"
import { Placement } from "@popperjs/core"
import { useZIndex } from "../contexts/z-index.contex"
import { useLogContextChanges } from "../../util/useLogContextChanges"

export function StepperPopup(props: PropsWithChildren) {
	const step_ctx = useContext(StepperContext)

	if (!step_ctx.activeStep) {
		return null
	}
	const active_target = step_ctx.activeStep.target
	if (!active_target) {
		return (
			<Placement_Screen placement={step_ctx.activeStep.placement}>
				{props.children}
			</Placement_Screen>
		)
	}
	if (typeof active_target === "string" || active_target.type === "area") {
		return (
			<Placement_Popper placement={step_ctx.activeStep.placement}>
				{props.children}
			</Placement_Popper>
		)
	}
	return (
		<Placement_Screen placement={step_ctx.activeStep.placement}>
			{props.children}
		</Placement_Screen>
	)
}

function Placement_Popper(props: { placement: Placement } & PropsWithChildren) {
	return (
		<Popper placement={props.placement}>
			<Popper.Placer>{props.children}</Popper.Placer>
		</Popper>
	)
}

function Placement_Screen(props: { placement: Placement } & PropsWithChildren) {
	const zindex_ctx = useZIndex()

	const style = useMemo(() => {
		const styleProps: React.CSSProperties = {
			pointerEvents: "none",
			position: "fixed",
			zIndex: zindex_ctx,
		}
		switch (props.placement) {
			case "top":
				styleProps.top = 0
				styleProps.left = 0
				styleProps.width = "100%"
				styleProps.display = "flex"
				styleProps.justifyContent = "center"
				break
			case "top-start":
				styleProps.top = 0
				styleProps.left = 0
				styleProps.width = "100%"
				styleProps.display = "flex"
				styleProps.justifyContent = "flex-start"
				break
			case "top-end":
				styleProps.top = 0
				styleProps.right = 0
				styleProps.width = "100%"
				styleProps.display = "flex"
				styleProps.justifyContent = "flex-end"
				break
			case "bottom":
				styleProps.bottom = 0
				styleProps.left = 0
				styleProps.width = "100%"
				styleProps.display = "flex"
				styleProps.justifyContent = "center"
				break
			case "bottom-start":
				styleProps.bottom = 0
				styleProps.left = 0
				styleProps.width = "100%"
				styleProps.display = "flex"
				styleProps.justifyContent = "flex-start"
				break
			case "bottom-end":
				styleProps.bottom = 0
				styleProps.right = 0
				styleProps.width = "100%"
				styleProps.display = "flex"
				styleProps.justifyContent = "flex-end"
				break
			case "left":
				styleProps.top = 0
				styleProps.left = 0
				styleProps.height = "100%"
				styleProps.display = "flex"
				styleProps.flexDirection = "row"
				styleProps.alignItems = "center"
				break
			case "left-end":
				styleProps.bottom = 0
				styleProps.left = 0
				styleProps.height = "100%"
				styleProps.display = "flex"
				styleProps.flexDirection = "row"
				styleProps.alignItems = "flex-end"
				break
			case "left-start":
				styleProps.top = 0
				styleProps.left = 0
				styleProps.height = "100%"
				styleProps.display = "flex"
				styleProps.flexDirection = "row"
				styleProps.alignItems = "flex-start"
				break
			case "right":
				styleProps.top = 0
				styleProps.right = 0
				styleProps.height = "100%"
				styleProps.display = "flex"
				styleProps.flexDirection = "row"
				styleProps.alignItems = "center"
				break
			case "right-end":
				styleProps.bottom = 0
				styleProps.right = 0
				styleProps.height = "100%"
				styleProps.display = "flex"
				styleProps.flexDirection = "row"
				styleProps.alignItems = "flex-end"
				break
			case "right-start":
				styleProps.top = 0
				styleProps.right = 0
				styleProps.height = "100%"
				styleProps.display = "flex"
				styleProps.flexDirection = "row"
				styleProps.alignItems = "flex-start"
				break
			case "auto-end": // all autos default to center
			case "auto-start":
			case "auto":
				styleProps.top = 0
				styleProps.left = 0
				styleProps.width = "100%"
				styleProps.height = "100%"
				styleProps.display = "flex"
				styleProps.justifyContent = "center"
				styleProps.alignItems = "center"
				break
		}
		return styleProps
	}, [props.placement, zindex_ctx])

	return <div style={style}>{props.children}</div>
}
