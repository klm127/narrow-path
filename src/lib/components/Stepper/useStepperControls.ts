import { useState } from "react"
import { TStepperContext } from "./stepper.context"

type TPartialStepperContext<Ctx = any> = {
	activeStep: TStepperContext<Ctx>["activeStep"]
	next: TStepperContext<Ctx>["next"]
	prev: TStepperContext<Ctx>["prev"]
	goto: TStepperContext<Ctx>["goto"]
	reset: TStepperContext<Ctx>["reset"]
	index: TStepperContext<Ctx>["index"]
	onLastStep: TStepperContext<Ctx>["onLastStep"]
	waiting: TStepperContext<Ctx>["waiting"]
	numSteps: TStepperContext<Ctx>["numSteps"]
}

/**
 * returns stepper state as the first array value, and the setter as the second array value.
 *
 * Provide the setter to <Stepper> to reverse prop drill the stepper state.
 *
 * ```tsx
 *
 * const [controls, setControls] = useStepperControls()
 *
 * return <>
 *     <button onClick={()=>controls.setRunning(true)}>Run</button>
 *     <Stepper setControls={setControls} />
 * </>
 *
 * ```
 */
export function useStepperControls<Ctx = any>() {
	const [controls, setControls] = useState<TStepperContext<Ctx>>(() => {
		return {
			activeStep: null!,
			next: () => {},
			prev: () => {},
			goto: (to: string) => {},
			setRunning: () => {},
			reset: () => {},
			restart: () => {},
			index: -1,
			onLastStep: false,
			waiting: false,
			numSteps: 0,
			ctx: null!,
			running: false,
		}
	})

	return [controls, setControls] as const
}
