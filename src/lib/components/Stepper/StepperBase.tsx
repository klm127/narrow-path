import { PropsWithChildren, useEffect, useMemo } from "react"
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
} & PropsWithChildren

export function StepperBase<Ctx>(props: TStepperBaseProps<Ctx>) {
	const vals = useStepperProvider<Ctx>({
		steps: props.steps,
		ctx: props.context,
	})

	const z_vals = useZIndexProvider({
		zIndex: props.zIndex || 1000,
	})

	useEffect(() => {
		if (props.setControls) props.setControls(vals)
	}, [props.setControls, vals.activeStep, vals.running, vals.index])

	const customContentComponentCtx_vals =
		useStepperContentComponentContextProvider()

	return (
		<ZIndexContext.Provider value={z_vals}>
			<StepperContentComponentContext.Provider
				value={customContentComponentCtx_vals}
			>
				<StepperContext.Provider value={vals as any}>
					{vals.running ? (
						<Target>
							{props.children}
							<StepperTargeter />
							<Overlay>
								<Overlay.Color>
									{props.overlayColor || "rgba(100,0,0,0.5)"}
								</Overlay.Color>
								<Overlay.Spotlights />
								{props.blockOverlay ? (
									<Overlay.ClickBlocker
										disallowSpotlightClicks={props.disallowSpotlightClicks}
									/>
								) : null}
							</Overlay>
							<Portal>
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
