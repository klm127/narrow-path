import { useContext, useEffect, useLayoutEffect, useRef, useState } from "react"
import { StepperContext } from "../stepper.context"
import { StepperContentComponentContext } from "./stepper.component.context"
import { ScreenTargetsContext } from "../../Target/screenTarget.context"
import { useArrowLocation } from "./usePositionArrow"
import { useZIndex } from "../../contexts/z-index.contex"

export function StepperArrowContent() {
	const stepper_context = useContext(StepperContext)
	if (!stepper_context) {
		throw new Error(
			"StepperArrowContent must be used within a StepperContext provider"
		)
	}
	const component_ctx = useContext(StepperContentComponentContext)
	if (!component_ctx) {
		throw new Error(
			"StepperArrowContent must be used within a StepperContentComponentContext provider"
		)
	}

	const targ_ctx = useContext(ScreenTargetsContext)
	if (!targ_ctx) {
		throw new Error(
			"StepperArrowContent must be used within a ScreenTargetsContext provider"
		)
	}

	const [ready, setReady] = useState(false)

	const z = useZIndex()

	useEffect(() => {
		setReady(false)
		const timer = setTimeout(
			() => {
				setReady(true)
			},
			targ_ctx.lastUpdateType !== undefined ? 0 : 10
		)
		return () => {
			clearTimeout(timer)
		}
	}, [
		targ_ctx.updateTrigger,
		stepper_context.index,
		targ_ctx.boxes,
		targ_ctx.lastUpdateType,
	])

	const arrow_pos = useArrowLocation({
		popupContainer: component_ctx.placementElement,
		target: targ_ctx.boxes[0],
		pad: component_ctx.arrowPad,
	})

	return ready ? (
		<div
			style={{
				position: "fixed",
				top: arrow_pos.pos.y,
				left: arrow_pos.pos.x,
				width: 1,
				height: 1,
				backgroundColor: "violet",
			}}
			data-arrow-position
		>
			<component_ctx.ArrowComponent
				arrow_pointing={arrow_pos.arrow_pointing}
				padding={component_ctx.arrowPad}
				step_data={stepper_context.activeStep!.data}
				stepper={stepper_context}
			/>
		</div>
	) : null
}
