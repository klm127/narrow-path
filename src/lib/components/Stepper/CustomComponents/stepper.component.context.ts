import { createContext, useEffect, useMemo, useRef, useState } from "react"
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
	arrowPadProp: {
		h: number
		w: number
	} = { h: 10, w: 10 },
	popupOffsetProp: [number, number] = [0, 10]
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

	const arrowPad = useMemo(() => arrowPadProp, [arrowPadProp.h, arrowPadProp.w])

	const popupOffset = useMemo(
		() => popupOffsetProp,
		[popupOffsetProp[0], popupOffsetProp[1]]
	)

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
