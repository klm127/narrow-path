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

/*

Factory pattern typing

export function createStep<T>() {
  return Object.assign(
    (props: { type: T } & PropsWithChildren) => StepBase(props),
    { StepInner: () => StepInner<T>() }
  )
}


*/

type TStepperBaseProps<Ctx> = {
	context: Ctx
	steps: TValidStepEntry<Ctx>[]
	running: boolean
} & PropsWithChildren

export function StepperBase<Ctx>(props: TStepperBaseProps<Ctx>) {
	const vals = useStepperProvider<Ctx>({
		steps: props.steps,
		ctx: props.context,
	})

	useEffect(() => {
		if (props.running !== vals.running) {
			vals.setRunning(props.running)
		}
	}, [props.running])

	const z_vals = useZIndexProvider({
		zIndex: 1000,
	})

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
								<Overlay.Color>rgba(100,0,0,0.5)</Overlay.Color>
								<Overlay.Spotlights />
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
