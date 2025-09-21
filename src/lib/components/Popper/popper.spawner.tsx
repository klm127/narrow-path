import { Placement } from "@popperjs/core"
import { PopperContext, usePopperProvider } from "./popper.context"
import { PropsWithChildren, useMemo } from "react"
import { PopperPlacer } from "./popperPlacer"

type TProps = {
	placement: Placement
	popperOffset?: [number, number]
} & PropsWithChildren

export function PopperSpawner(props: TProps) {
	const ctx_vals = usePopperProvider(props)

	return (
		<PopperContext.Provider value={ctx_vals}>
			{props.children}
		</PopperContext.Provider>
	)
}
