import { createContext, useContext, useState } from "react"
import { ScreenTargetsContext } from "../Target/screenTarget.context"
import { Placement } from "@popperjs/core"
import { TPopperWrapComponent } from "./popper.types"
import { PopperPlacer } from "./popperPlacer"

type TPopupProps = {
	placement: Placement
}

export function usePopperProvider(props: TPopupProps) {
	const target_ctx = useContext(ScreenTargetsContext)

	if (!target_ctx) {
		throw new Error("Popper must be used within a ScreenTargetsProvider")
	}

	const { placement = "bottom-start" } = props
	const target = target_ctx.boxes[0] || null

	return { target, placement }
}

export const PopperContext = createContext<ReturnType<
	typeof usePopperProvider
> | null>(null)
