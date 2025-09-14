import { TestComponentHeader } from "./header"
import { TestComponentBody } from "./body"
import { TestComponentContainer } from "./container"

export const TestComponent = Object.assign(TestComponentContainer, {
	Header: TestComponentHeader,
	Body: TestComponentBody,
})
