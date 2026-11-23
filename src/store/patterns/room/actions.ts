import {PatternAction} from "../pattern/types";
import {createRoomSocket, roomSockets} from "./service";
import {base64ToImageData, imageDataToBase64} from "../../../utils/canvas/helpers/imageData";
import {ThunkResult} from "../../../utils/actions/types";
import {AppDispatch, AppState, patternsService} from "../../index";
import {updateImage} from "../pattern/actions";
import {stop} from "../video/actions";
import _throttle from 'lodash/throttle';
import {isMeDrawer, parseMessage} from "./helpers";
import {MessageData, MessageType} from "./types";
import {base64Size} from "../../../utils/utils";
import {ERoomAction} from "./consts";
import {syncPatternCook} from "../cook/syncCook";

export interface CreateRoomAction extends PatternAction {
    roomName: string
}

export interface SetDrawerAction extends PatternAction {
    persist?: boolean
}

export interface SendMessageAction extends PatternAction {
    leftPersistent: string
    left: string
}

export interface ReceiveMessageAction extends PatternAction {
    message: MessageData
    isMine: boolean
}

export interface ReceiveDrawerAction extends PatternAction {
    drawer: string
    meDrawer: boolean
}

export interface ReceiveMembersAction extends PatternAction {
    members: number
}

export interface ReceiveTokenAction extends PatternAction {
    token: string
}

export const createRoom = (id: string, roomName: string): ThunkResult<CreateRoomAction, AppState> =>
    dispatch => {
        const roomSocket = createRoomSocket(roomName, {
            onImage: base64 => {
                base64ToImageData(base64).then(imageData => {
                    dispatch(updateImage({id, imageData, emit: false}));
                });
            },
            onMessage: (message, isMine) => {

                dispatch(receiveMessage(id, message, isMine));
            },
            onDrawer: drawer => {
                dispatch(receiveDrawer(id, drawer));
            },
            onMembers: members => {
                dispatch(receiveMembers(id, members));
            },
            onAuth: (token) => {
                dispatch(receiveToken(id, token));
            }
        });

        console.log(roomSocket);
        roomSockets.add(id, roomSocket);

        const action = dispatch({
            type: ERoomAction.CREATE_ROOM,
            id,
            roomName,
        });
        syncPatternCook(id);
        return action;
    };

export const leaveRoom = (id: string): ThunkResult<PatternAction | undefined, AppState> =>
    (dispatch, _getState) => {

        const roomSocket = roomSockets.get(id);

        if (!roomSocket) return;

        roomSockets.leave(id);

        const action = dispatch({
            type: ERoomAction.LEAVE_ROOM,
            id,
        });
        syncPatternCook(id);
        return action;
    };

const sendImageThrottled = _throttle((id: string, dispatch: AppDispatch, _getState: () => AppState) => {
    const imageData = patternsService.pattern[id]?.canvasService.getImageData();
    const roomSocket = roomSockets.get(id);
    if (!roomSocket || !imageData) return;

    roomSocket.image(imageDataToBase64(imageData));

    return dispatch({
        type: ERoomAction.IMAGE_SENT,
        id,
    })
}, 0);

export const sendImage = (id: string): ThunkResult<void, AppState> =>
    (dispatch, getState) => {
        sendImageThrottled(id, dispatch, getState);
    };

export const sendMessage = (id: string, message: string): ThunkResult<SendMessageAction | ReceiveMessageAction | undefined, AppState> =>
    (dispatch, _getState) => {

        const roomSocket = roomSockets.get(id);
        const resultImageData = patternsService.pattern[id].canvasService.getImageData();

        const {left, right, leftPersistent, leftParts} = parseMessage(message);

        if (roomSocket) {

            const imageBase64 = leftParts[1] && resultImageData
                ? imageDataToBase64(resultImageData)
                : undefined;

            if (imageBase64 && base64Size(imageBase64) > 4 * 1024 * 1024) {
                return dispatch(
                    receiveMessage(
                        id, {
                            type: MessageType.CommandError,
                            translate: {
                                key: 'message.tooBigImage'
                            }
                        },
                        false
                    ));
            }

            roomSocket.message(
                right,
                left,
                imageBase64
            );

            return dispatch({
                type: ERoomAction.MESSAGE_SENT,
                id,
                leftPersistent,
                left
            });
        }
    };

export const setDrawer = (id: string, persist?: boolean): ThunkResult<SetDrawerAction | undefined, AppState> =>
    (dispatch, getState) => {
        const roomValue = getState().patterns[id].room?.value;

        const roomSocket = roomSockets.get(id);
        const meDrawer = isMeDrawer(roomValue);
        const persistMeDrawer = roomValue?.persistMeDrawer;

        let needToggle;

        // console.log(meDrawer, !persist, persistMeDrawer)

        if (meDrawer) {
            if (!persist) { // from border
                if (persistMeDrawer) {
                    needToggle = false;
                } else {
                    needToggle = true;
                }
            } else { // from button
                if (persistMeDrawer) {
                    needToggle = true;
                } else {
                    needToggle = true;
                }
            }
        } else {
            if (!persist) { // from border
                needToggle = true;
            } else { // from button
                needToggle = true;
            }
        }


        if (needToggle) {

            const socketId = roomSocket?.socket.id
            if (socketId) roomSocket?.drawer(socketId);

            return dispatch({
                type: ERoomAction.SET_DRAWER,
                id,
                persist: meDrawer ? false : persist
            })
        }
    };

export const receiveMessage = (id: string, message: MessageData, isMine: boolean): ReceiveMessageAction => ({
    type: ERoomAction.RECEIVE_MESSAGE,
    message,
    isMine,
    id,
})
export const resetUnreaded = (id: string): PatternAction => ({type: ERoomAction.RESET_UNREADED, id});

export const receiveDrawer = (id: string, drawer: string): ThunkResult<ReceiveDrawerAction, AppState> =>
    (dispatch, _getState) => {
        const socketId = roomSockets.get(id)?.socket?.id;
        const meDrawer = socketId ? socketId === drawer : false;

        if (!meDrawer) {

            dispatch(stop(id));
        }

        return dispatch({
            type: ERoomAction.RECEIVE_DRAWER,
            drawer,
            meDrawer,
            id,
        })
    }

export const receiveMembers = (id: string, members: string): ReceiveMembersAction => ({
    type: ERoomAction.RECEIVE_MEMBERS,
    members: +members,
    id,
});

export const receiveToken = (id: string, token: string): ThunkResult<void, AppState> => (_dispatch, _getState) => {

    roomSockets.get(id)?.setToken(token);

    // dispatch({
    //     type: ERoomAction.RECEIVE_TOKEN,
    //     token,
    //     id,
    // })
};