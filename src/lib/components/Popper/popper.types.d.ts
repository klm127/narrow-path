import { Placement } from "@popperjs/core"
import { TTargetBox } from "../Target"
import { PropsWithChildren } from "react"

export type TPopperWrapProps = {
	placement: Placement
	target: TTargetBox | null
} & PropsWithChildren

export type TPopperWrapComponent = (props: TPopperWrapProps) => JSX.Element
