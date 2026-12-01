import { useJSON, useValue } from "@atom.io/react"
import { type RoomKey, roomKeysAtom } from "@atom.io/realtime"
import type { RealtimeRoomsTools } from "@atom.io/realtime/react"
import { usePullAtom, useRealtimeRooms } from "@atom.io/realtime/react"
import * as React from "react"

import type { ActualRoomName } from "../../library/room-names"
import { cpuCountAtom } from "../../library/store"
import css from "./ServerControl.module.css"

export function ServerControl(): React.ReactNode {
	const cpuCount = usePullAtom(cpuCountAtom)
	const allRoomKeys = useJSON(roomKeysAtom)
	const { myRoomKey, myOwnedRoomsAtom, roomSocket } =
		useRealtimeRooms<ActualRoomName>()

	const myOwnedRoomKeys = useValue(myOwnedRoomsAtom)

	return (
		<server-control className={css.class}>
			{Array.from({ length: cpuCount }).map((_, i) => {
				const roomKey: RoomKey | undefined = allRoomKeys[i]
				const hasJoined = roomKey && roomKey === myRoomKey
				const ownsRoom = myOwnedRoomKeys.has(roomKey)
				return (
					<Core
						key={i}
						indexNumber={i}
						roomKey={roomKey}
						roomSocket={roomSocket}
						ownsRoom={ownsRoom}
						hasJoined={hasJoined}
					/>
				)
			})}
			<button
				type="button"
				onClick={() => {
					roomSocket.emit(`createRoom`, `backend.worker.bug-rangers.bun`)
				}}
			>
				create room
			</button>
		</server-control>
	)
}

type CoreProps = {
	indexNumber: number
	roomKey?: RoomKey
	hasJoined?: boolean
	ownsRoom?: boolean
	roomSocket: RealtimeRoomsTools<ActualRoomName>[`roomSocket`]
}
function Core({
	indexNumber,
	roomKey,
	hasJoined,
	ownsRoom,
	roomSocket,
}: CoreProps) {
	return (
		<server-core>
			<span>
				Core {indexNumber}: {roomKey}
				{` `}
				<input type="checkbox" checked={ownsRoom} disabled />
				<input type="checkbox" checked={hasJoined} disabled />
			</span>
			{roomKey === undefined ? null : hasJoined ? (
				<button
					type="button"
					onClick={() => {
						roomSocket.emit(`leaveRoom`)
					}}
				>
					leave
				</button>
			) : (
				<button
					type="button"
					onClick={() => {
						roomSocket.emit(`joinRoom`, roomKey)
					}}
				>
					join
				</button>
			)}
			{roomKey && ownsRoom ? (
				<button
					type="button"
					onClick={() => {
						roomSocket.emit(`deleteRoom`, roomKey)
					}}
				>
					delete
				</button>
			) : null}
		</server-core>
	)
}
