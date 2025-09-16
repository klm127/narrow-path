import { PropsWithChildren } from "react"
import { FloaterContext, useFloaterProvider } from "./floater.context"

export function FloaterBase(props: PropsWithChildren) {
	const ctx_vals = useFloaterProvider()

	return (
		<FloaterContext.Provider value={ctx_vals}>
			{props.children}
		</FloaterContext.Provider>
	)
}
