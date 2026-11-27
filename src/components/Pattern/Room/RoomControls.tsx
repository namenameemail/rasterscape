import * as React from "react";
import cn from "classnames";
import {InputText, InputTextImperativeHandlers} from "../../_shared/inputs/InputText";
import {connect, MapDispatchToProps, MapStateToProps} from "react-redux";
import {AppState} from "../../../store";
import {createRoom, leaveRoom, setDrawer} from "../../../store/patterns/room/actions";
import './roomControls.scss';
import {WithTranslation, withTranslation} from "react-i18next";
import {Chat} from "./Chat";
import {ButtonHK} from "../../_shared/buttons/hotkeyed/ButtonHK";

export interface RoomControlsStateProps {
    connected: string
    drawer: string
    meDrawer: boolean
    members: number
}

export interface RoomControlsActionProps {
    createRoom(patternId: string, roomName: string): void

    leaveRoom(patternId: string): void

    setDrawer(patternId: string): void
}

export interface RoomControlsOwnProps {
    patternId: string
}

export interface RoomControlsProps extends RoomControlsStateProps, RoomControlsActionProps, RoomControlsOwnProps, WithTranslation {

}

export interface RoomControlsState {
    roomName?: string
}

export const RoomControlsComponent: React.FunctionComponent<RoomControlsProps> = React.memo((props) => {
    const {connected, t, patternId, meDrawer, members, createRoom, leaveRoom} = props;
    const [roomName, setRoomName] = React.useState("");
    const passInputRef = React.useRef<InputTextImperativeHandlers>(null);
    const propsRef = React.useRef(props);
    propsRef.current = props;

    React.useEffect(() => {
        const input = passInputRef.current
        if (input) setTimeout(input.focus, 0);
        return () => {
            const latest = propsRef.current;
            latest.leaveRoom(latest.patternId);
        };
    }, []);

    const handleCreateRoom = () => {
        createRoom(patternId, roomName);
    };

    const handleLeaveRoom = () => {
        leaveRoom(patternId);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && roomName) {
            handleCreateRoom();
        }
    }

    return (
        <div className={cn('room-controls', {
            'me-drawer': meDrawer
        })}>
            {connected && (<>
                <Chat
                    members={members}
                    patternId={patternId}
                />
            </>)}
            <div className={'room-enter'}>
                {!connected ? (<>
                    <InputText
                        ref={passInputRef}
                        disabled={!!connected}
                        value={roomName}
                        onKeyPress={handleKeyPress}
                        onChange={setRoomName}/>
                    <ButtonHK
                        disabled={!roomName}
                        onClick={handleCreateRoom}
                    >{t('room.enter')}</ButtonHK>
                </>) : (<>

                    <div
                        className={'room-name'}>
                        <span>{roomName}</span> {members ? <small>({members})</small> : <small>{t('room.connecting')}...</small>}
                    </div>
                    <ButtonHK
                        className={'room-delete'}
                        disabled={!roomName}
                        onDoubleClick={handleLeaveRoom}
                    >{t('room.leave')}</ButtonHK>
                </>)}
            </div>
        </div>
    );
});

const mapStateToProps: MapStateToProps<RoomControlsStateProps, RoomControlsOwnProps, AppState> = (state, {patternId}) => {
    const room = state.patterns[patternId].room?.value
    return {
        connected: room?.connected ?? '',
        drawer: room?.drawer ?? '',
        meDrawer: room?.meDrawer ?? false,
        members: room?.members ?? 0,
    }
};

const mapDispatchToProps: MapDispatchToProps<RoomControlsActionProps, RoomControlsOwnProps> = {
    createRoom,
    leaveRoom,
    setDrawer
};

export const RoomControls = connect<RoomControlsStateProps, RoomControlsActionProps, RoomControlsOwnProps, AppState>(
    mapStateToProps,
    mapDispatchToProps
)(withTranslation("common")(RoomControlsComponent));
