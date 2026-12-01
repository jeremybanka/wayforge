import { threeRenderer } from "@atom.io/spa/three"
import { atom, selector, setState } from "atom.io"
import { Scene } from "three"

import { usePullSelector } from "./realtime-hooks"
import { realtimeSocket } from "./socket-auth-service"

vi.mock(`./socket-auth-service`, async () => {
	const { io } = await import(`socket.io-client`)
	return { realtimeSocket: io({ autoConnect: false }) }
})

const pickSecondAtom = atom<boolean>({ key: `pickSecond`, default: false })
const firstValueAtom = atom<number>({ key: `firstValue`, default: 1 })
const secondValueAtom = atom<number>({ key: `secondValue`, default: 2 })
const selectedValueSelector = selector<number>({
	key: `selectedValue`,
	get: ({ get }) => get(get(pickSecondAtom) ? secondValueAtom : firstValueAtom),
})

test(`an existing scene tracks new selector dependencies after a newer consumer unmounts`, () => {
	vi.useFakeTimers()
	const emit = vi.spyOn(realtimeSocket, `emit`)
	const mount = () =>
		threeRenderer.render(() => {
			usePullSelector(selectedValueSelector)()
			return null
		}, new Scene())
	const first = mount()
	const second = mount()
	try {
		expect(emit).toHaveBeenCalledWith(`sub:firstValue`)
		second.dispose()
		vi.runAllTimers()
		expect(emit).not.toHaveBeenCalledWith(`unsub:firstValue`)

		setState(pickSecondAtom, true)
		vi.runAllTimers()
		expect(emit).toHaveBeenCalledWith(`sub:secondValue`)
		expect(emit).toHaveBeenCalledWith(`unsub:firstValue`)
		first.dispose()
		vi.runAllTimers()
		expect(emit).toHaveBeenCalledWith(`unsub:secondValue`)
		expect(emit).toHaveBeenCalledWith(`unsub:pickSecond`)
	} finally {
		first.dispose()
		second.dispose()
		vi.runAllTimers()
		vi.useRealTimers()
		emit.mockRestore()
	}
})
