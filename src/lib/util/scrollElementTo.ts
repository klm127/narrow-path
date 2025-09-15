export function scrollElementTo(
	scrollableElement: HTMLElement,
	target: HTMLElement,
	behavior: ScrollOptions["behavior"] = "smooth"
) {
	const parentRect = scrollableElement.getBoundingClientRect()
	const targetRect = target.getBoundingClientRect()

	const offsetTop =
		targetRect.top - parentRect.top + scrollableElement.scrollTop
	const offsetLeft =
		targetRect.left - parentRect.left + scrollableElement.scrollLeft

	scrollableElement.scrollTo({
		top: offsetTop,
		left: offsetLeft,
		behavior: behavior,
	})
}
