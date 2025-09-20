import { Step } from "./Step"
import { TValidStepEntry } from "./step.types"
import { StepGroupState } from "./StepGroupState"

export function prepareSteps<Ctx>(raw_steps: TValidStepEntry<Ctx>[]) {
	console.log("prepare steps ran")

	const stepGroups: StepGroupState<Ctx>[] = []
	let lastGroupState = new StepGroupState<Ctx>({ type: "group-state" })

	const steps: Step<Ctx>[] = []
	let lastStep: Step<Ctx> | undefined = undefined

	const stepsById: Record<string, Step<Ctx>> = {}

	let step_index = 0

	for (let i = 0; i < raw_steps.length; i++) {
		const step = raw_steps[i]
		if (step.type === "group-state") {
			stepGroups.push(lastGroupState)
			lastGroupState = new StepGroupState<Ctx>(step)
		} else if (step.type === "step" || step.type === undefined) {
			const stepInstance = new Step<Ctx>(step_index, step, lastGroupState)
			steps.push(stepInstance)
			stepInstance.prev = lastStep
			if (lastStep) {
				lastStep.next = stepInstance
			}
			lastStep = stepInstance
			step_index++
			if (step.custom_id) {
				if (stepsById[step.custom_id]) {
					throw new Error(`Duplicate step custom_id: ${step.custom_id}`)
				}
				stepsById[step.custom_id] = stepInstance
			}
		}
	}
	stepGroups.push(lastGroupState)

	return {
		steps,
		stepGroups,
		stepsById,
	}
}
