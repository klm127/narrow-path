import Portal from "../../lib/components/Portal"
import { useState } from "react"
import Target from "@/lib/components/Target/Target"
import Overlay from "@/lib/components/Overlay"
import { TestList } from "../common/TestList"
import { TestTable } from "../common/TestTable"

import "./move-anim.css"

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
			<div style={{ position: "relative", height: "30px" }}>
				<div className="sideMoving" id="side-moving">
					Side Moving!
				</div>
			</div>
			<Target>
				<Target.CorneredArea>
					<Target.Query>#li1</Target.Query>
					<Target.Query>#li3</Target.Query>
				</Target.CorneredArea>
				<Target.Query>.sidebar</Target.Query>
				<Target.Query>#side-moving </Target.Query>
				<Target.TimedWatch></Target.TimedWatch>
				<Target.CorneredArea>
					<Target.Query>#col1</Target.Query>
					<Target.Query>#col2</Target.Query>
					<Target.ScrollWatch>#table-container</Target.ScrollWatch>
				</Target.CorneredArea>
				<Overlay>
					<Overlay.Color>rgba(0,0,100, 0.5)</Overlay.Color>
					<Overlay.Spotlights />
					{/* <Overlay.ClickBlocker /> */}
				</Overlay>
			</Target>
		</div>
	)
}
