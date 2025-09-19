import { useContext, useEffect } from "react"
import { StepperContentComponentContext } from "./stepper.component.context"
import { TStepperContentComponent } from "./stepper.custom-components.types"

type TProps<TCtx> = {
	children: TStepperContentComponent<TCtx>
}
export function StepperPopupContentCustom<TCtx>(props: TProps<TCtx>) {
	const ctx = useContext(StepperContentComponentContext)

	if (!ctx) {
		throw new Error(
			"StepperPopupContentCustom must be used within a StepperContentComponentContext provider"
		)
	}

	useEffect(() => {
		ctx.setPopupContentComponent(() => props.children)
	}, [props.children])

	return null
}
