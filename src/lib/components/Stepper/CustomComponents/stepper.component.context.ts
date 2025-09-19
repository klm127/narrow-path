import { createContext, useEffect, useState } from "react"
import { StepperPopupContentDefault } from "./StepperPopupContentDefault"
import { StepperNavButtonsDefault } from "./StepperNavButtonsDefault"
import { TStepperContentComponent } from "./stepper.custom-components.types"

export function useStepperContentComponentContextProvider() {
	const [PopupContentComponent, setPopupContentComponent] = useState<
		TStepperContentComponent<any>
	>(() => StepperPopupContentDefault)

	useEffect(() => {
		console.log("PopupContentComponent changed", PopupContentComponent)
	}, [PopupContentComponent])

	const [NavButtonsComponent, setNavButtonsComponent] = useState<
		TStepperContentComponent<any>
	>(() => StepperNavButtonsDefault)

	return {
		PopupContentComponent,
		setPopupContentComponent,
		NavButtonsComponent,
		setNavButtonsComponent,
	}
}

export const StepperContentComponentContext = createContext<
	ReturnType<typeof useStepperContentComponentContextProvider>
>(null!)
