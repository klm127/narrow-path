import { CSSProperties, ComponentProps, JSX, createElement } from "react"
import { TStepperContentComponent } from "./stepper.custom-components.types"

export function makeComponentPart<
	TCtx,
	Tag extends keyof React.JSX.IntrinsicElements
>(
	eltype: Tag,
	val:
		| string
		| CSSProperties
		| TStepperContentComponent<TCtx>
		| undefined
		| null,
	baseStyle: React.CSSProperties = {},
	baseProps?: ComponentProps<Tag>
): (props: any) => JSX.Element | null {
	if (typeof val === "function") {
		return val
	} else if (val === null) {
		return () => null
	} else {
		const compProps = { ...baseProps }
		if (typeof val === "string") {
			compProps.className = val
		} else {
			if (!compProps.style) compProps.style = {}
			Object.assign(compProps.style, baseStyle)
			if (val) {
				Object.assign(compProps.style, val)
			}
		}
		return (props: ComponentProps<Tag>) => {
			const myCompProps = { ...compProps }
			if (props.children) {
				Object.assign(myCompProps, props)
			}
			return createElement(eltype, myCompProps)
		}
	}
}
