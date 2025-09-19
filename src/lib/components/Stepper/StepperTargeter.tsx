import { PropsWithChildren, useContext } from "react"
import { StepperContext } from "./stepper.context"
import Target from "../Target"

type TProps = {} & PropsWithChildren

/** Creates a targetting node based on the active step for use with the targetter. */
export function StepperTargeter(props: TProps) {
	const stepper_ctx = useContext(StepperContext)

	return stepper_ctx.activeStep ? (
		<>
			<stepper_ctx.activeStep.Target />
			<stepper_ctx.activeStep.ScrollWatch />
			<stepper_ctx.activeStep.IntervalWatch />
		</>
	) : null
}
