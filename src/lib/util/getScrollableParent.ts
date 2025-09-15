export function getScrollableParent(el: HTMLElement): HTMLElement | null {
	let parent = el.parentElement
	while (parent) {
		const overflowX = window.getComputedStyle(parent).overflowX
		const overflowY = window.getComputedStyle(parent).overflowY
		if (
			overflowX === "auto" ||
			overflowX === "scroll" ||
			overflowY === "auto" ||
			overflowY === "scroll"
		) {
			return parent
		}
		parent = parent.parentElement
	}
	return null
}
