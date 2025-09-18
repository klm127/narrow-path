import { StepperBase } from "./StepperBase"
import { StepperDebug } from "./StepperDebug"

export default function createStepper<Ctx>() {
	return Object.assign(StepperBase<Ctx>, {
		Debug: StepperDebug<Ctx>,
	})
}
