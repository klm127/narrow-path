import { Placement } from "@popperjs/core"
import { TTargetBox } from "../Target"
import { JSX, PropsWithChildren } from "react"
import type { TStepperContext } from "./stepper.context"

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

/**
 *  A tutorial step.
 */
export type TStepRaw<CustomCtx> = {
	type?: "step"

	custom_id?: string
	title: string
	content: React.ReactNode
	/**
	 * Target determines what element the step will point to. If not defined, or {type: 'none' } it will be placed fixed on the page. It can also be an area, defining a top left and bottom right corner in CSS selector format.
	 */
	target?: TStepTarget
	/**
	 * Placement, popper JS style. Normal popper JS placement for popper elements; the same placements work similarily for untargeted elements.
	 */
	placement?: Placement

	/** By default, the targetted element (if any), will be scrolled into view on the page. If an area, the topLeft element will be scrolled to. */
	disableScrollIntoView?: boolean

	/** Defaults to 'smooth' */
	scrollBehavior?: ScrollBehavior

	/**
	 * Selectors for elements to scroll watch; step position will be updated when these elements scroll.
	 */
	scrollWatch?: string | string[]

	/**
	 * Use interval watch if you have a moving target, or some other condition that requires the step to be repositioned on a regular basis.
	 */
	intervalWatch?: number | true // default 50ms when 'true'

	/**
	 * Extra data you want to associate with the step. This is not used internally by the stepper, but may be useful for your own code.
	 */
	extra?: Record<string, any>

	/** If true, allow clicks on the spotlight area. No effect if the overlay is clickable anyway.
	 *
	 * You need to set 'blockOverlay' to true on the StepperBase, and 'disallowSpotlightClicks' to true on the StepperBase, for this to have any effect; essentially it will create exceptions.
	 */
	spotLightClicks?: boolean

	/**
	 * If true, allow clicks on the overlay area. Default false.
	 *
	 * You need to set 'blockOverlay' to true on the StepperBase for this to have any effect.
	 */
	unblockOverlay?: boolean

	/** Executes before this step is entered. Use this lifecycle to prepare the DOM so the element(s) you want to target are visible before the step is shown.
	 *
	 * Return 'false' to skip the step entirely, if some condition isn't met.
	 */
	onBeforeEnter?: boolCb<CustomCtx>
	/**
	 * Executes after this step is entered. This is a good candidate to dynamically change the content of the step based on some elements in the DOM. Don't use an arrow function to preserver 'this'; it will be bound to the step object.
	 */
	onAfterEnter?: voidCb<CustomCtx>
	/**
	 * Executes before this step is exited.
	 */
	onBeforeExit?: voidCb<CustomCtx>
	/**
	 * Executes after this step is exited.
	 */
	onAfterExit?: voidCb<CustomCtx>
}

/**
 * A group state step. This step type is not a visible step, but rather a way to group multiple steps together so that you can have common lifecycle events for the group. For example, if you have a series of steps that all require some part of the DOM to be visible, you can use a group state step to ensure that part of the DOM is visible before any of the steps in the group are shown.
 */
export type TStepGroupState<TCustomCtx> = {
	type: "group-state"

	/** Add any step defaults you would like to apply, such as 'placement', here. These will be applied to all steps in the group, when they don't have values explicitly defined. */
	step_defaults?: Partial<Omit<TStepRaw<TCustomCtx>, "type" | "custom_id">>

	/**
	 * Executes before entry into each step in the group.
	 *
	 * 'this' is bound to the step being entered.
	 */
	onBeforeEnterEach?: boolCb<TCustomCtx>
	/**
	 * Executes after entry into each step in the group.
	 *
	 * 'this' is bound to the step being entered.
	 */
	onAfterEnterEach?: voidCb<TCustomCtx>
	/**
	 * Executes before exit from each step in the group.
	 * `this` is bound to the step being exited.
	 */
	onBeforeExitEach?: voidCb<TCustomCtx>
	/**
	 * Executes after exit from each step in the group.
	 * `this` is bound to the step being exited.
	 */
	onAfterExitEach?: voidCb<TCustomCtx>
}

export type TValidStepEntry<CustomCtx> =
	| TStepRaw<CustomCtx>
	| TStepGroupState<CustomCtx>
