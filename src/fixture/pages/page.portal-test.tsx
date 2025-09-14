import Portal from "@/lib/components/Portal"

export function Page_PortalTest() {
	return (
		<div>
			<h1>Portal Test Page</h1>
			<ul>
				<li>Test 1</li>
				<li>Test 2</li>
				<li>Test 3</li>
			</ul>
			<div>Lorem ipsum valori est</div>
			<Portal>
				<div
					style={{
						position: "absolute",
						top: "50%",
						left: "50%",
						border: "1px solid black",
						pointerEvents: "auto",
					}}
				>
					This was portaled! <button>OK</button>
				</div>
			</Portal>
		</div>
	)
}
