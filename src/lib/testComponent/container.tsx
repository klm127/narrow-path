import { TestComponentBody } from "@/lib/testComponent/body"
import { TestComponentHeader } from "@/lib/testComponent/header"
import { ComponentProps, PropsWithChildren } from "react"

export function TestComponentContainer(props: ComponentProps<"div">) {
	return (
		<div {...props}>
			{props.children ? (
				props.children
			) : (
				<>
					<TestComponentHeader />
					<TestComponentBody />
				</>
			)}
		</div>
	)
}
