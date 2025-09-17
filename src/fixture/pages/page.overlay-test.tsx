import Portal from "../../lib/components/Portal"
import { useState } from "react"
import Target from "@/lib/components/Target/Target"
import Overlay from "@/lib/components/Overlay"
import { TestList } from "../common/TestList"
import { TestTable } from "../common/TestTable"

export function Page_OverlayTest() {
	const [target, setTarget] = useState<string>("#test-2")

	return (
		<div>
			<h1>Overlay Test Page</h1>
			<TestList />
			<div>Lorem ipsum valori est</div>
			<TestTable />
			<button onClick={() => setTarget("#col-last")}>
				overlay to last column
			</button>
			<button onClick={() => setTarget("#col-1")}>
				overlay to first column
			</button>
			<Target>
				<Target.Area>
					<Target.Query>#li1</Target.Query>
					<Target.Query>#li3</Target.Query>
				</Target.Area>
				<Target.Query>.sidebar</Target.Query>
				<Target.Area>
					<Target.Query>#col1</Target.Query>
					<Target.Query>#col2</Target.Query>
					<Target.ScrollWatch>#table-container</Target.ScrollWatch>
				</Target.Area>
				<Target.ScrollWatch>#scroll-div</Target.ScrollWatch>
				<Overlay>
					<Overlay.Color>rgba(0,0,100, 0.5)</Overlay.Color>
					<Overlay.Spotlights />
					{/* <Overlay.ClickBlocker /> */}
				</Overlay>
			</Target>
		</div>
	)
}
