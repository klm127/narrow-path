import { TStepRaw } from "../step.types"
import { TTargetBox } from "../../Target"
import { JSX, PropsWithChildren } from "react"

import { TStepperContext } from "../stepper.context"

export type TStepperContentComponentProps<Ctx> = {
	custom_ctx: Ctx
	data: Omit<
		TStepRaw<Ctx>,
		"onBeforeEnter" | "onAfterEnter" | "onBeforeExit" | "onAfterExit"
	>
	target: TTargetBox | undefined | null
	stepper: TStepperContext<Ctx>
} & PropsWithChildren

export type TStepperContentComponent<Ctx> = (
	props: TStepperContentComponentProps<Ctx>
) => JSX.Element | null
