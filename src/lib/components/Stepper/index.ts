import { StepperBase } from "./StepperBase"
import { StepperDebug } from "./StepperDebug"
import { StepperNavCustom } from "./CustomComponents/StepperNavButtonsCustom"
import { StepperPopupContentCustom } from "./CustomComponents/StepperPopupContentCustom"
import { StepperNavButtonsStyledComponentFactory } from "./CustomComponents/StepperNavButtonsStyledComponentFactory"
import { StepperPopupContentStyledComponentFactory } from "./CustomComponents/StepperPopupContentStyledComponentFactory"

export default function createStepper<Ctx>() {
	return Object.assign(StepperBase<Ctx>, {
		Debug: StepperDebug<Ctx>,
		CustomPopup: StepperPopupContentCustom<Ctx>,
		CustomNav: StepperNavCustom<Ctx>,
		CustomStyledPopup: StepperPopupContentStyledComponentFactory<Ctx>,
		CustomStyledNav: StepperNavButtonsStyledComponentFactory<Ctx>,
	})
}
