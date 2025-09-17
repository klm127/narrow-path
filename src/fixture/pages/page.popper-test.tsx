import { createPopper, Placement, placements } from "@popperjs/core"
import { useEffect, useState } from "react"
import Portal from "../../lib/components/Portal"

export function Page_PopperTest() {
	const [ttel, setTTel] = useState<HTMLElement | null>(null)

	const [target, setTarget] = useState<string>("#li1")

	const [targetEl, setTargetEl] = useState<HTMLElement | null>(null)

	useEffect(() => {
		const qry_el = document.querySelector<HTMLElement>("#tooltip")
		if (qry_el) {
			setTTel(qry_el)
		}
	}, [setTTel])

	useEffect(() => {
		const qry_el = document.querySelector<HTMLElement>(target)
		if (qry_el) {
			setTargetEl(qry_el)
		}
	}, [target, setTargetEl])

	const [popper, setPopper] = useState<ReturnType<typeof createPopper> | null>(
		null
	)

	const [placement, setPlacement] = useState<Placement>("bottom")

	useEffect(() => {
		if (targetEl && ttel) {
			if (popper == null) {
				setPopper(
					createPopper(targetEl, ttel, {
						modifiers: [{ name: "eventListeners", enabled: false }],
					})
				)
			} else {
				if (
					popper.state.elements.reference !== targetEl ||
					popper.state.elements.popper !== ttel
				) {
					popper.destroy()
					setPopper(
						createPopper(targetEl, ttel, {
							modifiers: [{ name: "eventListeners", enabled: false }],
						})
					)
				}
			}
		}
	}, [targetEl, ttel, setPopper])

	useEffect(() => {
		if (popper) {
			popper.setOptions((options) => {
				return {
					...options,
					placement: placement,
				}
			})
			popper.update()
		}
	}, [popper, placement])

	return (
		<div>
			<h1>Popper Test</h1>
			<ul>
				<li id="li1" onClick={() => setTarget("#li1")}>
					Test 1
				</li>
				<li id="li2" onClick={() => setTarget("#li2")}>
					Test 2
				</li>
				<li id="li3" onClick={() => setTarget("#li3")}>
					Test 3
				</li>
				<li id="li4" onClick={() => setTarget("#li4")}>
					Test 4
				</li>
			</ul>
			<div id="div1" onClick={() => setTarget("#div1")}>
				Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
				tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
				veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
				commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
				velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
				occaecat cupidatat non proident, sunt in culpa qui officia deserunt
				mollit anim id est laborum.
			</div>
			<div
				style={{
					overflowX: "auto",
					maxWidth: "200px",
				}}
			>
				<table>
					<thead>
						<tr>
							<th>col1</th>
							<th>col2</th>
							<th>col3</th>
							<th>col4</th>
							<th>col5</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<td id="col1">col1 content</td>
							<td id="col2">col2 content</td>
							<td id="col3">col3 content</td>
							<td id="col4">col4 content</td>
							<td id="col5">col5 content</td>
						</tr>
					</tbody>
				</table>
			</div>
			<div>
				<button onClick={() => setTarget("#col1")}>col1</button>
				<button onClick={() => setTarget("#col2")}>col2</button>
				<button onClick={() => setTarget("#col3")}>col3</button>
				<button onClick={() => setTarget("#col4")}>col4</button>
				<button onClick={() => setTarget("#col5")}>col5</button>
			</div>
			<div>
				{placements.map((p, i) => {
					return (
						<button
							key={i}
							onClick={() => {
								setPlacement(p)
							}}
						>
							{p}
						</button>
					)
				})}
			</div>
			<Portal>
				<div
					id="tooltip"
					style={{
						border: "1px solid black",
						width: "300px",
						textAlign: "center",
						padding: 5,
						backgroundColor: "lightgray",
					}}
				>
					Tooltip - {placement}
				</div>
			</Portal>
		</div>
	)
}
