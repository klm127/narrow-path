import { Placement } from "@popperjs/core"
import { TTargetBox } from "../Target"
import { JSX, PropsWithChildren } from "react"

export type TCBProps<CustomCtx> = {
	ctx: CustomCtx
}

type boolCb<CustomCtx> = (
	props: TCBProps<CustomCtx>
) => Promise<boolean | undefined>
type voidCb<CustomCtx> = (props: TCBProps<CustomCtx>) => Promise<void>

export type TStepTarget =
	| string
	| {
			type: "area"
			topLeft: string
			bottomRight: string
	  }
	| {
			type: "none"
	  }

export type TStepRaw<CustomCtx> = {
	type?: "step"

	custom_id?: string
	title: string
	content: React.ReactNode
	target?: TStepTarget
	placement?: Placement

	scollWatch?: string | string[]

	extra?: Record<string, any>

	onBeforeEnter?: boolCb<CustomCtx>
	onAfterEnter?: voidCb<CustomCtx>
	onBeforeExit?: voidCb<CustomCtx>
	onAfterExit?: voidCb<CustomCtx>
}

export type TStepGroupState<TCustomCtx> = {
	type: "group-state"
	// onBeforeStateBegin?: boolCb<TCustomCtx>
	// onAfterStateEnd?: voidCb<TCustomCtx>

	onBeforeEnterEach?: boolCb<TCustomCtx>
	onAfterEnterEach?: voidCb<TCustomCtx>
	onBeforeExitEach?: voidCb<TCustomCtx>
	onAfterExitEach?: voidCb<TCustomCtx>
}

export type TValidStepEntry<CustomCtx> =
	| TStepRaw<CustomCtx>
	| TStepGroupState<CustomCtx>

export type TPopupComponent = (
	props: {
		placement: Placement
		target: TTargetBox | null
	} & PropsWithChildren
) => JSX.Element

export type TStepperContentComponentProps<Ctx> = {
	customCtx: Ctx
	data: Omit<
		TStepRaw<Ctx>,
		"onBeforeEnter" | "onAfterEnter" | "onBeforeExit" | "onAfterExit"
	>
	target: TTargetBox | undefined | null
	stepper: TStepperContext<Ctx>
}

export type TStepperContentComponent<Ctx> = (
	props: TStepperContentComponentProps<Ctx>
) => JSX.Element
