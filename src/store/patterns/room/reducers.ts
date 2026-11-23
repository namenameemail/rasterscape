import {
    CreateRoomAction,
    ReceiveDrawerAction,
    ReceiveMembersAction,
    ReceiveMessageAction,
    SendMessageAction,
    SetDrawerAction
} from "./actions";
import {PatternAction, PatternState} from "../pattern/types";
import {reducePattern} from "../pattern/helpers";
import {RoomValue} from "./types";
import {messageFilterByType} from "./helpers";
import {ERoomAction} from "./consts";

const writeRoom = (pattern: PatternState, value: RoomValue | null): PatternState => {
    if (!pattern.room) return pattern
    return {
        ...pattern,
        room: {
            ...pattern.room,
            value,
        },
    }
}

const currentRoom = (pattern: PatternState): RoomValue => pattern.room?.value ?? {}

export const roomReducers = {
    [ERoomAction.CREATE_ROOM]: reducePattern<CreateRoomAction>(
        (pattern, action) => writeRoom(pattern, {
            connected: action.roomName,
            persistentMessagePart: '>',
        })),
    [ERoomAction.SET_DRAWER]: reducePattern<SetDrawerAction>(
        (pattern, action) => writeRoom(pattern, {
            ...currentRoom(pattern),
            persistMeDrawer: action.persist,
        })),
    [ERoomAction.MESSAGE_SENT]: reducePattern<SendMessageAction>(
        (pattern, action) => writeRoom(pattern, {
            ...currentRoom(pattern),
            persistentMessagePart: action.leftPersistent,
        })),
    [ERoomAction.LEAVE_ROOM]: reducePattern<PatternAction>(
        (pattern, _action) => writeRoom(pattern, null)),
    [ERoomAction.RECEIVE_MESSAGE]: reducePattern<ReceiveMessageAction>(
        (pattern, action) => {
            if (!pattern.room) return pattern
            const type = action.message.type
            const filter = type ? messageFilterByType[type] : undefined
            const current = pattern.room.value?.messages ?? []
            const oldMessages = filter
                ? current.filter((message) => !filter(action.message, message.data))
                : current
            return writeRoom(pattern, {
                ...currentRoom(pattern),
                messages: [...oldMessages, {
                    data: action.message,
                    unreaded: !action.isMine,
                }].slice(-44),
                unreaded: true,
            })
        }),
    [ERoomAction.RESET_UNREADED]: reducePattern<PatternAction>(
        (pattern, _action) => {
            const messages = pattern.room?.value?.messages
            if (!messages) return pattern
            return writeRoom(pattern, {
                ...currentRoom(pattern),
                messages: messages.map(message => ({
                    ...message,
                    unreaded: false,
                })),
                unreaded: false,
            })
        }),
    [ERoomAction.RECEIVE_DRAWER]: reducePattern<ReceiveDrawerAction>(
        (pattern, action) => writeRoom(pattern, {
            ...currentRoom(pattern),
            drawer: action.drawer,
            meDrawer: action.meDrawer,
        })),
    [ERoomAction.RECEIVE_MEMBERS]: reducePattern<ReceiveMembersAction>(
        (pattern, action) => writeRoom(pattern, {
            ...currentRoom(pattern),
            members: action.members,
        }))
};
