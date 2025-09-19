import { PropsWithChildren, useEffect } from "react"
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

/**
 * Base props for the stepper component.
 */
export type TStepperBaseProps<Ctx> = {
	context: Ctx
	/** Array of steps and group states. */
	steps: TValidStepEntry<Ctx>[]
	/** Your controlled running state. */
	running: boolean
	/** Your controlled running state setter. */
	setRunning: (to: boolean) => void
	/** Color string for overlay. */
	overlayColor?: string
	/** Whether to block clicks on the overlay area. Default false. */
	blockOverlay?: boolean
	/** Prevents user from clicking the spotlighted area. Default false. */
	disallowSpotlightClicks?: boolean
	/** Calls an effect to goto a step with the given custom id. */
	goToStep?: string
	/** Default 1000 */
	zIndex?: number
} & PropsWithChildren

export function StepperBase<Ctx>(props: TStepperBaseProps<Ctx>) {
	const vals = useStepperProvider<Ctx>({
		steps: props.steps,
		ctx: props.context,
		running: props.running,
		setRunning: props.setRunning,
	})

	const z_vals = useZIndexProvider({
		zIndex: props.zIndex || 1000,
	})

	useEffect(() => {
		if (props.goToStep) {
			vals.goto(props.goToStep)
		}
	}, [props.goToStep])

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
