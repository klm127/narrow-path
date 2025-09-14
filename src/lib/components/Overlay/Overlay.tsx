import { PropsWithChildren } from "react"
import { useOverlayContextProvider } from "./_useOverlayContextProvider"
import { OverlayContext } from "./OverlayContext"

type TOverlayProps = {
	/** default: true */
	blockClicks?: boolean
	/** default: `rgba(0, 0, 0, 0.4)` */
	backgroundColor?: string
} & PropsWithChildren

export function Overlay(props: TOverlayProps) {
	const vals = useOverlayContextProvider()

	const { blockClicks = true, backgroundColor = "rgba(0,0,0,0.4)" } = props

	const pointerEvent = blockClicks ? "auto" : "none"

	return (
		<OverlayContext.Provider value={vals}>
			<div
				style={{
					position: "fixed",
					top: 0,
					left: 0,
					width: "100%",
					height: "100%",
					overflow: "hidden",
					pointerEvents: vals.cutout ? "none" : pointerEvent,
				}}
			>
				<svg
					width="100%"
					height="100%"
					style={{
						pointerEvents: "none",
						overflow: "hidden",
						overflowX: "hidden",
						overflowY: "hidden",
					}}
				>
					<defs>
						<mask id={"rightpath-cutout-mask"}>
							<rect x="0" y="0" width="100vw" height="100vh" fill="white" />
							{vals.cutout && (
								<rect
									x={vals.cutout.x}
									y={vals.cutout.y}
									width={vals.cutout.width}
									height={vals.cutout.height}
									fill="black"
								/>
							)}
						</mask>
					</defs>
					<rect
						x="0"
						y="0"
						width="100vw"
						height="100%"
						fill={backgroundColor}
						mask="url(#rightpath-cutout-mask)"
					/>
				</svg>

				{vals.cutout && (
					<>
						{/* Top Non-clickable */}
						<div
							style={{
								position: "absolute",
								top: 0,
								left: 0,
								right: 0,
								height: vals.cutout.y,
								backgroundColor: "transparent",
								pointerEvents: pointerEvent,
							}}
						/>
						{/* bottom non clickable */}
						<div
							style={{
								position: "absolute",
								left: 0,
								right: 0,
								top: vals.cutout.y + vals.cutout.height,
								height: `100%`,
								pointerEvents: pointerEvent,
								backgroundColor: "transparent",
								overflow: "hidden",
							}}
						/>
						{/* left non-clickable  */}
						<div
							style={{
								position: "absolute",
								top: vals.cutout.y,
								left: 0,
								width: vals.cutout.x,
								height: vals.cutout.height,
								pointerEvents: pointerEvent,
								backgroundColor: "transparent",
								overflow: "hidden",
							}}
						/>
						{/* right non-clickable */}
						<div
							style={{
								position: "absolute",
								top: vals.cutout.y,
								left: vals.cutout.x + vals.cutout.width,
								width: "100%",
								height: vals.cutout.height,
								pointerEvents: pointerEvent,
								backgroundColor: "transparent",
								overflow: "hidden",
							}}
						/>
						{/* clickable area  */}
						<div
							style={{
								position: "absolute",
								left: vals.cutout.x,
								top: vals.cutout.y,
								width: vals.cutout.width,
								height: vals.cutout.height,
								pointerEvents: "none",
								backgroundColor: "transparent",
							}}
						></div>
					</>
				)}
			</div>
			{props.children}
		</OverlayContext.Provider>
	)
}
