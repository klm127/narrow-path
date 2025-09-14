import ReactFloater from "react-floater"

export function Page_FloaterTest() {
	return (
		<>
			<div>
				<ul>
					<ReactFloater
						component={
							<div
								style={{
									color: "blue",
									background: "lightgray",
									maxWidth: "100px",
								}}
							>
								Custom content!
							</div>
						}
					>
						<li>Test 1 (*)</li>
					</ReactFloater>

					<ReactFloater
						content="I am a floater"
						styles={{
							arrow: {
								color: "lightgreen",
							},
						}}
					>
						<li>Test 2</li>
					</ReactFloater>
					<li>Test 3</li>
					<li>Test 4</li>
				</ul>
			</div>
			<hr />
			<img
				src="https://via.placeholder.com/150"
				id="im1"
				style={{
					height: "150px",
					width: "150px",
				}}
			/>
			<hr />
			<ReactFloater
				content="targeted the image!"
				target="#im1"
				wrapperOptions={{
					offset: -2,
					placement: "top",
					position: true,
				}}
			>
				<button>image info</button>
			</ReactFloater>
			<div>
				Lorem Ipsum is simply dummy text of the printing and typesetting
				industry. Lorem Ipsum has been the industry's standard dummy text ever
				since the 1500s, when an unknown printer took a galley of type and
				scrambled it to make a type specimen book. It has survived not only five
				centuries, but also the leap into electronic typesetting, remaining
				essentially unchanged. It was{" "}
				<span style={{ color: "gold" }}>popularised</span> in the 1960s with the
				release of Letraset sheets containing Lorem Ipsum passages, and more
				recently with desktop publishing software like Aldus PageMaker including
				versions of Lorem Ipsum.
			</div>
			<ReactFloater content="This is the floater content.">
				<span>click me</span>
			</ReactFloater>
		</>
	)
}
