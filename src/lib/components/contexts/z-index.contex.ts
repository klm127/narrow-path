import { createContext, useContext, useState } from "react"
import { WarningContext } from "./warning.context"

type TProps = {
	/** Default to 1000 */
	zIndex?: number
}
export function useZIndexProvider(props: TProps) {
	const [zIndex, setZIndex] = useState(props.zIndex ? props.zIndex : 1000)
	return {
		zIndex,
		setZIndex,
	}
}

export const ZIndexContext = createContext<
	ReturnType<typeof useZIndexProvider>
>(null!)

export function useZIndex() {
	const ctx = useContext(ZIndexContext)
	const warn = useContext(WarningContext).warn
	if (!ctx) {
		warn(
			"ZIndexContext not found; please ensure your component is wrapped in a <ZIndexContext.Provider>. Returning default zIndex of 1000."
		)
		return {
			zIndex: 1000,
			setZIndex: (n: number) => {
				warn(
					"ZIndexContext not found; cannot set zIndex. Please ensure your component is wrapped in a <ZIndexContext.Provider>."
				)
			},
		}
	} else {
		return ctx
	}
}
