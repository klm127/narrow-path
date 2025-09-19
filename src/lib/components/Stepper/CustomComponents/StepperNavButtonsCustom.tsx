import { useContext, useEffect } from "react"
import { StepperContentComponentContext } from "./stepper.component.context"
import { TStepperContentComponent } from "./stepper.custom-components.types"

type TProps<TCtx> = {
	children: TStepperContentComponent<TCtx>
}

/** Define a custom component for the navbar. */
export function StepperNavCustom<TCtx>(props: TProps<TCtx>) {
	const ctx = useContext(StepperContentComponentContext)

	if (!ctx) {
		throw new Error(
			"StepperNavCustom must be used within a StepperContentComponentContext provider"
		)
	}

	useEffect(() => {
		ctx.setNavButtonsComponent(() => props.children)
	}, [props.children])

	return null
}
