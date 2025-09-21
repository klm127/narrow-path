import { TStepRaw } from "../step.types"
import { TTargetBox } from "../../Target"
import { JSX, PropsWithChildren, RefObject } from "react"

import { TStepperContext } from "../stepper.context"

type TStepData = Omit<
	TStepRaw<Ctx>,
	"onBeforeEnter" | "onAfterEnter" | "onBeforeExit" | "onAfterExit"
>

export type TStepperContentComponentProps<Ctx> = {
	custom_ctx: Ctx
	data: TStepData
	target: TTargetBox | undefined | null
	stepper: TStepperContext<Ctx>
} & PropsWithChildren

export type TStepperContentComponent<Ctx> = (
	props: TStepperContentComponentProps<Ctx>
) => JSX.Element | null

export type TArrowPointing = "up" | "down" | "left" | "right" | "none"

export type TArrowComponentProps<Ctx> = {
	step_data: TStepData
	stepper: TStepperContext<Ctx>
	padding: { h: number; w: number }
	arrow_pointing: TArrowPointing
}

export type TArrowComponent<Ctx> = (
	props: TArrowComponentProps<Ctx>
) => JSX.Element | null
