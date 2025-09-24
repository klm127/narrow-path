import { PropsWithChildren, useEffect, useMemo, useRef } from "react"
import { TValidStepEntry } from "./step.types"
import { StepperContext, useStepperProvider } from "./stepper.context"
import Target from "../Target"
import { StepperTargeter } from "./StepperTargeter"
import Overlay from "../Overlay"
import { StepperPopup } from "./StepperPopup"
import Portal from "../Portal"
import {
	useZIndex,
	useZIndexProvider,
	ZIndexContext,
} from "../contexts/z-index.contex"
import {
	StepperContentComponentContext,
	useStepperContentComponentContextProvider,
} from "./CustomComponents/stepper.component.context"
import { StepperPopupContent } from "./CustomComponents/StepperPopupContent"
import { StepperNavContent } from "./CustomComponents/StepperNavButtonsContent"
import { useStepperControls } from "./useStepperControls"
import { useLogContextChanges } from "../../util/useLogContextChanges"
import { StepperArrowContent } from "./CustomComponents/StepperArrowContent"

/**
 * Base props for the stepper component.
 */
export type TStepperBaseProps<Ctx> = {
	context: Ctx
	/** Array of steps and group states. */
	steps: TValidStepEntry<Ctx>[]
	/** Color string for overlay. */
	overlayColor?: string
	/** Whether to block clicks on the overlay area. Default false. */
	blockOverlay?: boolean
	/** Prevents user from clicking the spotlighted area. Default false. */
	disallowSpotlightClicks?: boolean
	/** Default 1000 */
	zIndex?: number
	/** Access all stepper controls */
	setControls?: ReturnType<typeof useStepperControls<Ctx>>[1]

	/** Set Popper offset. Defaults to [0, 10] */
	popupOffset?: [number, number]

	/** Set a pad area for the spotlight. Defaults to 0. Visual effect only, for the overlay; doesn't affect click blocker. */
	spotLightPadding?: number

	/** Move arrow positioner slightly so that when it's on the edge, it pads in */
	arrowPad?: {
		h: number
		w: number
	}
} & PropsWithChildren

export function StepperBase<Ctx>(props: TStepperBaseProps<Ctx>) {
	const vals = useStepperProvider<Ctx>({
		steps: props.steps,
		ctx: props.context,
	})

	const memoizedStepperVals = useMemo(() => {
		return vals
	}, Object.values(vals))

	const z_vals = useZIndexProvider({
		zIndex: props.zIndex || 1000,
	})

	const setControlsRef = useRef(props.setControls)
	setControlsRef.current = props.setControls

	useEffect(() => {
		if (props.setControls) {
			props.setControls(vals)
		}
	}, [
		vals.activeStep,
		vals.running,
		vals.index,
		props.setControls,
		vals.numSteps,
		vals.waiting,
		vals.next,
		vals.prev,
	])

	const customContentComponentCtx_vals =
		useStepperContentComponentContextProvider(props.arrowPad, props.popupOffset)

	return (
		<ZIndexContext.Provider value={z_vals}>
			<StepperContentComponentContext.Provider
				value={customContentComponentCtx_vals}
			>
				<StepperContext.Provider value={memoizedStepperVals as any}>
					{vals.running ? (
						<Target>
							<StepperTargeter />
							<Overlay>
								<Overlay.Color>
									{props.overlayColor || "rgba(100,0,0,0.5)"}
								</Overlay.Color>
								<Overlay.Spotlights padding={props.spotLightPadding} />
								{props.blockOverlay && !vals.activeStep?.unblocks_overlay ? (
									<Overlay.ClickBlocker
										disallowSpotlightClicks={
											props.disallowSpotlightClicks &&
											!vals.activeStep?.allows_spotlight_clicks
										}
									/>
								) : null}
							</Overlay>
							<Portal zIndex={z_vals}>
								<StepperArrowContent />
								<StepperPopup>
									<StepperPopupContent />
								</StepperPopup>
								<StepperNavContent />
							</Portal>
						</Target>
					) : null}
					{props.children}
				</StepperContext.Provider>
			</StepperContentComponentContext.Provider>
		</ZIndexContext.Provider>
	)
}
