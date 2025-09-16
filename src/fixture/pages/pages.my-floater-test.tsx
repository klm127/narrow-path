import Floater from "@/lib/components/Floater"
import Target from "../../lib/components/Target"
import Portal from "../../lib/components/Portal"
import Overlay from "../../lib/components/Overlay"
import { useState } from "react"
import { TFloaterPlacement } from "../../lib/components/Floater/floater.types"

export function Page_MyFloaterTest() {
	const [target, setTarget] = useState<string>("#f1")
	const [placement, setPlacement] = useState<TFloaterPlacement>("bottom")

	return (
		<>
			<div>
				<ul>
					<li>Test1</li>
					<li>Test2</li>
					<li id="f1" onClick={() => setTarget("#f1")}>
						Test3
					</li>
					<li>Test4</li>
					<li id="f2" onClick={() => setTarget("#f2")}>
						Test5
					</li>
				</ul>
				<hr />
				<div style={{ maxWidth: "100px" }}>
					Lorem ipsum dolerum est lango tito august ceasurus dolerum net fast
					forst fist fast
				</div>
			</div>
			<Target>
				<Target.Query>{target}</Target.Query>
				<Overlay>
					<Overlay.Color>rgba(100,0,0,0.5)</Overlay.Color>
					<Overlay.Spotlights />
					{/* <Overlay.ClickBlocker /> */}
				</Overlay>
				<Floater>
					<Portal>
						<Floater.Popup placement="bottom">
							<button>OK</button>
						</Floater.Popup>
					</Portal>
				</Floater>
			</Target>
		</>
	)
}
