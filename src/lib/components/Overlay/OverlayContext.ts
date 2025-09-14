import { createContext, useContext } from "react"
import { useOverlayContextProvider } from "./_useOverlayContextProvider"

export const OverlayContext = createContext<
	ReturnType<typeof useOverlayContextProvider>
>(null!)

export function useOverlayContext() {
	const ctx = useContext(OverlayContext)
	if (!ctx)
		throw new Error("useOverlayContext must be used within OverlayProvider")
	return ctx
}
