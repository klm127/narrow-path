import {
	useScreenTargetsProvider,
	ScreenTargetsContext,
} from "@/lib/components/Target/screenTarget.context"
import { PropsWithChildren } from "react"
import Portal from "@/lib/components/Portal"

export function RightPathRoot(props: PropsWithChildren) {
	const screenTarget = useScreenTargetsProvider()

	return (
		<Portal>
			<ScreenTargetsContext.Provider value={screenTarget}>
				{props.children}
			</ScreenTargetsContext.Provider>
		</Portal>
	)
}
