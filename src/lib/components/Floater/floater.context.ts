import { createContext, useEffect, useState } from "react"
import { TPopupComponent } from "./floater.types"
import { FloaterDefaultPopup } from "./FloaterDefaultPopup"

export function useFloaterProvider() {
	const [popupComponent, setPopupComponent] = useState<TPopupComponent>(
		() => FloaterDefaultPopup
	)

	useEffect(() => {
		if (typeof popupComponent !== "function") {
			setPopupComponent(() => FloaterDefaultPopup)
		}
	}, [popupComponent])

	const setCustomPopupComponent = (component: TPopupComponent) => {
		setPopupComponent(() => component)
	}

	useEffect(() => {
		console.log("popup component changed: ", popupComponent)
		console.log("type", typeof popupComponent)
		console.log("is equal?", popupComponent === FloaterDefaultPopup)
	}, [popupComponent])

	return {
		popupComponent,
		setCustomPopupComponent,
	}
}

export const FloaterContext = createContext<
	ReturnType<typeof useFloaterProvider>
>(null!)
