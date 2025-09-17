import { useState } from "react"
import Target from "../../lib/components/Target"
import { TestList } from "../common/TestList"
import { TestTable } from "../common/TestTable"
import { Popup } from "../../lib/components/Popup/Popup"
import Portal from "../../lib/components/Portal"

export function Page_PopperWrap() {
	const [target, setTarget] = useState<string>("#li1")

	return (
		<div>
			<h1>Popper Wrap Test</h1>
			<TestList itemClicked={setTarget} />
			<TestTable tdClicked={setTarget} />
			{target}
			<Portal>
				<Target>
					<Target.Query>{target}</Target.Query>
					<Target.ScrollWatch>#table-container</Target.ScrollWatch>
					<Popup placement="bottom">Popup content</Popup>
				</Target>
			</Portal>
		</div>
	)
}
