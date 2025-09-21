import { useContext, useEffect } from "react"
import { TArrowComponent } from "./stepper.custom-components.types"
import { StepperContentComponentContext } from "./stepper.component.context"

type TStepperArrowCustomProps = {
	children: TArrowComponent<any>
}

export function StepperArrowCustom(props: TStepperArrowCustomProps) {
	const ctx = useContext(StepperContentComponentContext)

	if (!ctx) {
		throw new Error(
			"StepperArrowCustom must be used within a StepperContentComponentContext provider"
		)
	}

	useEffect(() => {
		ctx.setArrowComponent(() => props.children)
	}, [props.children])

	return null
}
