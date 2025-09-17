type TProps = {
	itemClicked?: (id: string) => void
}

export function TestList(props: TProps) {
	const { itemClicked = () => {} } = props
	return (
		<ul>
			<li id="li1" onClick={() => itemClicked("#li1")}>
				List Item 1
			</li>
			<li id="li2" onClick={() => itemClicked("#li2")}>
				List Item 2
			</li>
			<li id="li3" onClick={() => itemClicked("#li3")}>
				List Item 3
			</li>
			<li id="li4" onClick={() => itemClicked("#li4")}>
				List Item 4
			</li>
			<li id="li5" onClick={() => itemClicked("#li5")}>
				List Item 5
			</li>
			<li id="li6" onClick={() => itemClicked("#li6")}>
				List Item 6
			</li>
			<li id="li7" onClick={() => itemClicked("#li7")}>
				List Item 7
			</li>
			<li id="li8" onClick={() => itemClicked("#li8")}>
				List Item 8
			</li>
			<li id="li9" onClick={() => itemClicked("#li9")}>
				List Item 9
			</li>
		</ul>
	)
}
