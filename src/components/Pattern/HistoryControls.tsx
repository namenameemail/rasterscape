import * as React from "react";
import {HistoryValue} from "../../store/patterns/history/types";
import {useTranslation} from 'react-i18next';
import {connect, MapDispatchToProps, MapStateToProps} from "react-redux";
import {AppState} from "../../store";
import {redo, undo} from "../../store/patterns/history/actions";
import {isMeDrawer} from "../../store/patterns/room/helpers";
import {ButtonHK} from "../_shared/buttons/hotkeyed/ButtonHK";

export interface HistoryControlsStateProps {
    history: HistoryValue
    isVideoPlaying: boolean
    isPlatformerPlaying: boolean
    meDrawer: boolean
}

export interface HistoryControlsActionProps {

    redo(id: string): void

    undo(id: string): void

}

export interface HistoryControlsOwnProps {
    patternId: string

}

export interface HistoryControlsProps extends HistoryControlsStateProps, HistoryControlsActionProps, HistoryControlsOwnProps {

}

export const HistoryControlsComponent: React.FC<HistoryControlsProps> = (props) => {

    const {
        meDrawer,
        undo,
        redo,
        history,
        isVideoPlaying,
        isPlatformerPlaying,
        patternId,
    } = props;

    const isPlaybackActive = isVideoPlaying || isPlatformerPlaying;

    const onUndo = React.useCallback(() => {
        undo(patternId);
    }, [undo, patternId]);

    const onRedo = React.useCallback(() => {
        redo(patternId);
    }, [redo, patternId]);

    const {t} = useTranslation("common");
    return (
        <div className={'flex-col history-controls'}>
            <ButtonHK
                onClick={onUndo}
                disabled={!history.before.length || isPlaybackActive || !meDrawer}
                width={70}>
                <span>{t('patternControls.undo')}</span> <small>{history.before.length ? `(${history.before.length})` : ""}</small>
            </ButtonHK>
            <ButtonHK
                onClick={onRedo}
                disabled={!history.after.length || isPlaybackActive || !meDrawer}
                width={70}>
                <span>{t('patternControls.redo')}</span> <small>{history.after.length ? `(${history.after.length})` : ""}</small>
            </ButtonHK>
        </div>
    );
};

const emptyHistory: HistoryValue = {before: [], after: [], current: {}}

const mapStateToProps: MapStateToProps<HistoryControlsStateProps, HistoryControlsOwnProps, AppState> = (state, {patternId}) => {
    const pattern = state.patterns[patternId]
    return {
        history: pattern?.history?.value ?? emptyHistory,
        isVideoPlaying: !!(pattern?.video?.params.updatingOn || pattern?.video?.params.receivingOn),
        isPlatformerPlaying: !!pattern?.platformer?.params.playingOn,
        meDrawer: isMeDrawer(pattern?.room?.value)
    }
}

const mapDispatchToProps: MapDispatchToProps<HistoryControlsActionProps, HistoryControlsOwnProps> = {
    redo,
    undo,
};

export const HistoryControls = connect<HistoryControlsStateProps, HistoryControlsActionProps, HistoryControlsOwnProps, AppState>(
    mapStateToProps,
    mapDispatchToProps
)(HistoryControlsComponent);
