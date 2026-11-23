import {handleActions} from "redux-actions";
import {ERoomsAction} from "./actions";

export interface Room {
    name: string
}

export interface RoomsState {
    rooms: Room[]
}

const isRoom = (value: unknown): value is Room => {
    if (typeof value !== 'object' || !value) return false
    return 'name' in value && typeof value.name === 'string'
}

export const roomsReducer = handleActions<RoomsState>({
    [ERoomsAction.UPDATE_ROOMS]: (state, action) => {
        if (!('rooms' in action) || !Array.isArray(action.rooms)) return state
        const rooms: Room[] = []
        for (const item of action.rooms) {
            if (!isRoom(item)) return state
            rooms.push(item)
        }
        return {rooms}
    }
}, {
    rooms: []
});
