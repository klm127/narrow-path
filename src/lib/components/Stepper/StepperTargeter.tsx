import { PropsWithChildren, useContext, useEffect, useRef } from "react"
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

	const scrollViewTimeoutRef = useRef<number>(0)

	useEffect(() => {
		if (stepper_ctx?.activeStep) {
			if (
				stepper_ctx.activeStep.target &&
				!stepper_ctx.activeStep.scroll_into_view_disabled
			) {
				if (!stepper_ctx.activeStep.target) {
					return () => clearTimeout(scrollViewTimeoutRef.current)
				}
				let el_q = "body"
				if (typeof stepper_ctx.activeStep.target === "string") {
					el_q = stepper_ctx.activeStep.target
				} else if (stepper_ctx.activeStep.target.type === "area") {
					el_q = stepper_ctx.activeStep.target.topLeft
				} else {
					return () => clearTimeout(scrollViewTimeoutRef.current)
				}
				scrollViewTimeoutRef.current = setTimeout(() => {
					const el = document.querySelector(el_q) as HTMLElement
					if (el) {
						el.scrollIntoView({
							behavior: stepper_ctx.activeStep.scroll_behavior,
						})
					}
				}, 100)
				return () => clearTimeout(scrollViewTimeoutRef.current)
			}
		}
		return () => clearTimeout(scrollViewTimeoutRef.current)
	}, [stepper_ctx?.activeStep])

	return stepper_ctx.activeStep ? (
		<>
			<stepper_ctx.activeStep.Target />
			<stepper_ctx.activeStep.ScrollWatch />
			<stepper_ctx.activeStep.IntervalWatch />
		</>
	) : null
}
