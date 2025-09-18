import { createContext, useState } from "react"
import { TStepperContentComponent } from "./step.types"
import { StepperContentDefault } from "./StepperContentDefault"

export function useStepperContentComponentContextProvider() {
	const [Component, setComponent] = useState<TStepperContentComponent<any>>(
		() => StepperContentDefault
	)

	return {
		Component,
		setComponent,
	}
}

export const StepperContentComponentContext = createContext<
	ReturnType<typeof useStepperContentComponentContextProvider>
>(null!)
