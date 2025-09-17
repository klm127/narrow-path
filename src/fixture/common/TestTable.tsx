type TTestTableProps = {
	tdClicked?: (id: string) => void
	tableId?: string
	containerId?: string
}

export function TestTable(props: TTestTableProps) {
	const {
		tdClicked = () => {},
		tableId = "table",
		containerId = "table-container",
	} = props

	return (
		<div
			id={containerId}
			style={{
				maxWidth: "200px",
				overflowX: "auto",
			}}
		>
			<table id={tableId}>
				<thead>
					<tr>
						<th>col1</th>
						<th>col2</th>
						<th>col3</th>
						<th>col4</th>
						<th>col5</th>
						<th>col6</th>
						<th>col7</th>
					</tr>
				</thead>
				<tbody>
					<tr>
						<td id="col1" onClick={() => tdClicked("#col1")}>
							column 1 content
						</td>
						<td id="col2" onClick={() => tdClicked("#col2")}>
							column 2 content
						</td>
						<td id="col3" onClick={() => tdClicked("#col3")}>
							column 3 content
						</td>
						<td id="col4" onClick={() => tdClicked("#col4")}>
							column 4 content
						</td>
						<td id="col5" onClick={() => tdClicked("#col5")}>
							column 5 content
						</td>
						<td id="col6" onClick={() => tdClicked("#col6")}>
							column 6 content
						</td>
						<td id="col7" onClick={() => tdClicked("#col7")}>
							column 7 content
						</td>
					</tr>
				</tbody>
			</table>
		</div>
	)
}
