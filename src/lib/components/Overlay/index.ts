import { OverlayBase } from "./Overlay"
import { OverlayClickBlocker } from "./OverlayClickBlocker"
import { OverlaySpotlights } from "./OverlaySpotlights"
import { OverlayColor } from "./OverlayColor"

/**
 * Creates a fixed overlay on the screen, portaled to the top level of the document.
 * ```tsx
 * <Overlay>
 *  <Overlay.Color>rgba(0,0,0,0.5)</Overlay.Color>
 *  <Overlay.Spotlights />
 *  <Overlay.ClickBlocker />
 * </Overlay>
 *
 * ```
 */
const Overlay = Object.assign(OverlayBase, {
	/** Set a color for the overlay. EG
	 * ```
	 * <Overlay.Color>rgba(0,0,0,0.5)</Overlay.Color>
	 * ``` */
	Color: OverlayColor,
	/**
	 * Must be have access to Target's context. Creates visible "holes" in the overlay for each Target.
	 */
	Spotlights: OverlaySpotlights,
	/**
	 * Creates invisible divs that block clicks to everything except the targets.
	 */
	ClickBlocker: OverlayClickBlocker,
})

export default Overlay
