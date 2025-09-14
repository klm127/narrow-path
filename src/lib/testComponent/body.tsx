import { ComponentProps } from "react"

/**
 * The body of the TestComponent.
 */
export function TestComponentBody(props: ComponentProps<"p">) {
	return (
		<p {...props}>{props.children ? props.children : "Test Component Body"}</p>
	)
}
