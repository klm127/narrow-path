export function waitForElementToQuery(
	selector: string,
	timeout = 5000
): Promise<HTMLElement | null> {
	return new Promise((resolve) => {
		const interval = 100 // Check every 100ms
		let elapsedTime = 0
		const timer = setInterval(() => {
			const element = document.querySelector<HTMLElement>(selector)
			if (element) {
				clearInterval(timer)
				resolve(element)
			} else {
				elapsedTime += interval
				if (elapsedTime >= timeout) {
					clearInterval(timer)
					resolve(null) // Timeout reached, resolve with null
				}
			}
		}, interval)
	})
}
