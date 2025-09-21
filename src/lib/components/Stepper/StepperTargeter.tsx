import { PropsWithChildren, useContext, useEffect } from "react"
import { StepperContext } from "./stepper.context"
import Target from "../Target"
import { ScreenTargetsContext } from "../Target/screenTarget.context"

type TProps = {} & PropsWithChildren

/** Creates a targetting node based on the active step for use with the targetter. */
export function StepperTargeter(props: TProps) {
	const stepper_ctx = useContext(StepperContext)
	const targ_ctx = useContext(ScreenTargetsContext)

	useEffect(() => {
		if (stepper_ctx?.activeStep) {
			if (!stepper_ctx.activeStep.has_interval) {
				targ_ctx.clearUpdateType()
			}
		}
	}, [stepper_ctx.activeStep, targ_ctx.clearUpdateType])

	return stepper_ctx.activeStep ? (
		<>
			<stepper_ctx.activeStep.Target />
			<stepper_ctx.activeStep.ScrollWatch />
			<stepper_ctx.activeStep.IntervalWatch />
		</>
	) : null
}
