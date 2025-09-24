import { useContext, useEffect, useRef, useState } from "react"
import { StepperContext } from "../stepper.context"
import { StepperContentComponentContext } from "./stepper.component.context"
import { ScreenTargetsContext } from "../../Target/screenTarget.context"
import {
	useLogChanges,
	useLogContextChanges,
} from "../../../util/useLogContextChanges"

export function StepperPopupContent() {
	const stpper_ctx = useContext(StepperContext)
	if (!stpper_ctx) {
		throw new Error(
			"StepperPopupContent must be used within a StepperContext provider"
		)
	}
	const component_ctx = useContext(StepperContentComponentContext)
	if (!component_ctx) {
		throw new Error(
			"StepperPopupContent must be used within a StepperContentComponentContext provider"
		)
	}

	const targ_ctx = useContext(ScreenTargetsContext)

	if (!targ_ctx) {
		throw new Error(
			"StepperPopupContent must be used within a ScreenTargetsContext provider"
		)
	}

	return (
		<component_ctx.PopupContentComponent
			custom_ctx={stpper_ctx.ctx}
			stepper={stpper_ctx}
			data={stpper_ctx.activeStep.data}
			target={targ_ctx.boxes[0]}
		/>
	)
}
