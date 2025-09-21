import { createContext, useEffect, useRef, useState } from "react"
import { StepperPopupContentDefault } from "./StepperPopupContentDefault"
import { StepperNavButtonsDefault } from "./StepperNavButtonsDefault"
import {
	TArrowComponent,
	TStepperContentComponent,
} from "./stepper.custom-components.types"
import { StepperArrowDefault } from "./StepperArrowDefault"

type TProps = {
	arrowPad?: {
		h: number
		w: number
	}
}

export function useStepperContentComponentContextProvider(
	arrowPad: {
		h: number
		w: number
	} = { h: 10, w: 10 },
	popupOffset: [number, number] = [0, 10]
) {
	const [PopupContentComponent, setPopupContentComponent] = useState<
		TStepperContentComponent<any>
	>(() => StepperPopupContentDefault)

	const [NavButtonsComponent, setNavButtonsComponent] = useState<
		TStepperContentComponent<any>
	>(() => StepperNavButtonsDefault)

	const [ArrowComponent, setArrowComponent] = useState<TArrowComponent<any>>(
		() => StepperArrowDefault
	)

	const placementElement = useRef<HTMLDivElement | null>(null)

	return {
		PopupContentComponent,
		setPopupContentComponent,
		NavButtonsComponent,
		setNavButtonsComponent,
		ArrowComponent,
		setArrowComponent,
		placementElement,
		arrowPad,
		popupOffset,
	}
}

export const StepperContentComponentContext = createContext<
	ReturnType<typeof useStepperContentComponentContextProvider>
>(null!)
