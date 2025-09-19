import createStepper from "./Stepper"

import type {
	TStepRaw as TStep,
	TValidStepEntry,
	TStepGroupState as TGroupState,
} from "./Stepper/step.types"

import type {
	TStepperContentComponentProps as TCustomComponentProps,
	TStepperContentComponent as TCustomComponent,
} from "./Stepper/CustomComponents/stepper.custom-components.types"

import type { TStepperNavButtonsStyledComponentFactoryProps as TStyledNavButtonsProps } from "./Stepper/CustomComponents/StepperNavButtonsStyledComponentFactory"

import type { TStepperPopupContentStyledComponentFactoryProps as TStyledPopupProps } from "./Stepper/CustomComponents/StepperPopupContentStyledComponentFactory"

import type { TStepperBaseProps as TProps } from "./Stepper/StepperBase"

export { useStepperControls } from "./Stepper/useStepperControls"

export default createStepper

export type {
	TProps,
	TStep,
	TStyledNavButtonsProps,
	TStyledPopupProps,
	TValidStepEntry,
	TGroupState,
	TCustomComponent,
	TCustomComponentProps,
}
