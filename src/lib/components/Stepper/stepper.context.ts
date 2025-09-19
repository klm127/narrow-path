import {
	act,
	createContext,
	use,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react"
import { TValidStepEntry } from "./step.types"
import { prepareSteps } from "./prepareSteps"
import { Step } from "./Step"
import { WarningContext } from "../contexts/warning.context"
import { useWhyDidYouUpdate } from "../../util/whyDidYouUpdate"

type useStepperProps<Ctx> = {
	ctx: Ctx
	steps: TValidStepEntry<Ctx>[]
}

export function useStepperProvider<Ctx>(props: useStepperProps<Ctx>) {
	const ctxRef = useRef(props.ctx)
	ctxRef.current = props.ctx

	const { warn } = useContext(WarningContext)

	const [running, setRunning] = useState(false)

	const prepared = useMemo(() => prepareSteps<Ctx>(props.steps), [props.steps])

	if (prepared.steps.length === 0) {
		throw new Error(
			"No steps provided to Stepper; at least 1 step is required."
		)
	}

	const [waiting, setWaiting] = useState(false)

	const [index, setIndex] = useState(0)

	const [onLastStep, setOnLastStep] = useState(false)

	useEffect(() => {
		setOnLastStep(index === prepared.steps.length - 1)
	}, [index, prepared.steps])

	const [activeStep, setActiveStep] = useState(prepared.steps[0])

	const changeStep = useCallback(async () => {
		if (index >= prepared.steps.length) return
		if (index < 0) return
		if (index === activeStep.index) return

		const new_step = prepared.steps[index]

		// before enter on new step
		setWaiting(true)
		const canEnter = await new_step.onBeforeEnter({ ctx: ctxRef.current })
		setWaiting(false)
		if (canEnter === false) {
			warn(`Step ${index} prevented from entering.`)
			const subsequent =
				index > activeStep.index ? new_step.next : new_step.prev
			if (subsequent) {
				setIndex(subsequent.index)
			} else {
				setRunning(false)
			}
			return
		}
		await activeStep.onBeforeExit({ ctx: ctxRef.current })
		await activeStep.onAfterExit({ ctx: ctxRef.current })
		await new_step.onAfterEnter({ ctx: ctxRef.current })
		setActiveStep(new_step)
	}, [activeStep, prepared.steps, warn, index, setWaiting])

	useEffect(() => {
		changeStep()
	}, [index, changeStep])

	const next = useCallback(() => {
		if (activeStep.next) {
			setIndex(activeStep.next.index)
		} else {
			setRunning(false)
		}
	}, [activeStep, setRunning])

	const prev = useCallback(() => {
		if (activeStep.prev) {
			setIndex(activeStep.prev.index)
		} else {
			setRunning(false)
		}
	}, [activeStep, setRunning])

	const goto = useCallback(
		(id: string) => {
			const next_step = prepared.stepsById[id]
			if (!next_step) {
				warn(`No step found with id: ${id}`)
			} else {
				setIndex(next_step.index)
			}
		},
		[prepared.stepsById]
	)

	const reset = useCallback(() => {
		setIndex(0)
		setRunning(false)
	}, [setRunning, setIndex])

	const restart = useCallback(() => {
		reset()
		setRunning(true)
	}, [reset, setRunning])

	// return contextValue
	return {
		/** The active step. */
		activeStep,
		/** Whether the stepper is currently running. */
		running: running,
		/** The current step index. */
		index,
		/** Move to the next step. */
		next,
		/** Move to the previous step. */
		prev,
		/** Move to a specific step by its custom_id. */
		goto,
		/** Start or stop the stepper. */
		setRunning: setRunning,
		/** Reset the stepper and stop it. */
		reset,
		/** Start the stepper from the beginning. */
		restart,
		/** Your custom context. */
		ctx: ctxRef.current,
		/** Whether the stepper is on the last step. */
		onLastStep,
		/** Whether the stepper is waiting for 'onBeforeEnter' */
		waiting,
		/** The total number of steps. */
		numSteps: prepared.steps.length,
	}
}

export const StepperContext = createContext<
	ReturnType<typeof useStepperProvider>
>(null!)

export type TStepperContext<Ctx> = ReturnType<typeof useStepperProvider<Ctx>>
