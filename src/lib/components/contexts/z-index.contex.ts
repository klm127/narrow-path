import { createContext, useContext, useMemo, useState } from "react"
import { WarningContext } from "./warning.context"

type TProps = {
	/** Default to 1000 */
	zIndex?: number
}
export function useZIndexProvider(props: TProps) {
	const [zIndex, setZIndex] = useState(props.zIndex ? props.zIndex : 1000)
	return zIndex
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
		return 1000
	} else {
		return ctx
	}
}
