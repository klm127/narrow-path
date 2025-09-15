import Portal from "../../lib/components/Portal"
import { useState } from "react"
import Target from "@/lib/components/Target/Target"
import Overlay from "@/lib/components/Overlay"

export function Page_OverlayTest() {
	const [target, setTarget] = useState<string>("#test-2")

	return (
		<div>
			<h1>Overlay Test Page</h1>
			<ul>
				<li id="test-1" onClick={() => setTarget("#test-1")}>
					Test 1
				</li>
				<li id="test-2" onClick={() => setTarget("#test-2")}>
					Test 2
				</li>
				<li id="test-3" onClick={() => setTarget("#test-3")}>
					Test 3
				</li>
			</ul>
			<div>Lorem ipsum valori est</div>
			<div style={{ maxWidth: "200px", overflowX: "auto" }} id="scroll-div">
				<table>
					<thead>
						<tr>
							<th>col1</th>
							<th>col2</th>
							<th>col3</th>
							<th>col</th>
							<th>col</th>
							<th>col</th>
							<th>col</th>
							<th>col</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<td id="col-1">Value in col 1</td>
							<td>Value in col 2 (target)</td>
							<td>Value in col 3</td>
							<td>Value in col</td>
							<td>Value in col</td>
							<td>Value in col</td>
							<td>Value in col</td>
							<td id="col-last">Value in col</td>
						</tr>
					</tbody>
				</table>
			</div>
			<button onClick={() => setTarget("#col-last")}>
				overlay to last column
			</button>
			<button onClick={() => setTarget("#col-1")}>
				overlay to first column
			</button>
			<Target>
				<Target.Query>{target}</Target.Query>
				<Target.Query>#col-1</Target.Query>
				<Target.Query>.sidebar</Target.Query>
				<Target.ScrollWatch>#scroll-div</Target.ScrollWatch>
				<Overlay>
					<Overlay.Color>rgba(0,0,100, 0.5)</Overlay.Color>
					<Overlay.Spotlights />
					<Overlay.ClickBlocker />
				</Overlay>
			</Target>
		</div>
	)
}
