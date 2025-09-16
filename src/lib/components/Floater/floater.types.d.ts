import { JSX, PropsWithChildren } from "react"
import { TTargetBox } from "../Target"

export type TFloaterPlacement = "top" | "bottom" | "left" | "right" | "auto"

export type TPopupProps = {
	/** Default 'auto' */
	placement?: TFloaterPlacement

	/** Defaults to first index target */
	target: TTargetBox
} & PropsWithChildren

export type TPopupComponent = (props: TPopupProps) => JSX.Element
