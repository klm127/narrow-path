import { ComponentProps } from "react"

export function TestComponentHeader(props: ComponentProps<"div">) {
	return (
		<h1 {...props}>
			{props.children ? props.children : "Test Component Header"}
		</h1>
	)
}
