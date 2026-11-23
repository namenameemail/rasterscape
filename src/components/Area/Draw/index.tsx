import * as React from "react";
import {CanvasProps} from "../../_shared/Canvas";
import {AppState} from "../../../store";
import {connect, MapDispatchToProps, MapStateToProps} from "react-redux";
import {startDrawChanging, stopDrawChanging} from "../../../store/changing/actions";
import classNames from "classnames";
import './draw.scss';
import {PatternState} from "../../../store/patterns/pattern/types";
import {setPosition} from "../../../store/position";
import {CanvasLight} from "../../_shared/Canvas/CanvasLight";

export interface CanvasDrawStateProps {

    pattern: PatternState
    activePattern: boolean
    optimization: boolean
}

export interface CanvasDrawActionProps {
    startChanging(): void

    stopChanging(): void

    setPosition(patternId: string, x: number, y: number): void

}

export interface CanvasDrawOwnProps extends CanvasProps {
    patternId: string
    mask?: boolean
    disabled?: boolean

    onCanvasRef?(canvas: HTMLCanvasElement): void
}

export interface CanvasDrawProps extends CanvasDrawStateProps, CanvasDrawActionProps, CanvasDrawOwnProps {
}

const CanvasDrawComponent: React.FC<CanvasDrawProps> = (props) => {


    const [_changing, setStateChanging] = React.useState<boolean>(false);
    const [_moving, setStateMoving] = React.useState<boolean>(false);

    const {
        patternId,
        mask,

        startChanging,
        stopChanging,


        onLeave,
        onEnter,
        onChange,
    } = props;


    const downHandler = React.useCallback(() => {

        setStateChanging(true);

        startChanging();

    }, [startChanging]);

    const enterHandler = React.useCallback(() => {
        onEnter?.();

        setStateMoving(true);
    }, [onEnter]);
    const leaveHandler = React.useCallback(() => {
        onLeave?.();

        setStateMoving(false);
    }, [onLeave]);

    const upHandler = React.useCallback(() => {

        setStateChanging(false);
        stopChanging();
        onChange?.();
    }, [stopChanging, onChange]);

    const {
        children,
        className,
        disabled,
        onCanvasRef,
        style,
        // ...restProps
    } = props;

    return (
        <CanvasLight
            //{...restProps}
            name={patternId}
            style={style}
            // pointerLock={(tool === EToolType.Brush && brushType === EBrushType.Select)}
            // drawOnMove={true}
            disabled={disabled}
            className={classNames("draw", {
                'mask': mask,
                'disabled': disabled
            }, className)}
            onDown={downHandler}
            onEnter={enterHandler}
            onLeave={leaveHandler}
            onUp={upHandler}
            // width={width}
            // height={height}
            // onChange={handleChange}
            onCanvasRef={onCanvasRef}
        >
            {children}
        </CanvasLight>
    );

}

const mapStateToProps: MapStateToProps<CanvasDrawStateProps, CanvasDrawOwnProps, AppState> = (state, {patternId}) => ({
    pattern: state.patterns[patternId],
    activePattern: state.activePattern.patternId === patternId,
    optimization: state.optimization.on,
    // coordinates: (state.position.patternId === patternId) ? state.position.coordinates : null,
});

const mapDispatchToProps: MapDispatchToProps<CanvasDrawActionProps, CanvasDrawOwnProps> = {
    startChanging: startDrawChanging,
    stopChanging: stopDrawChanging,
    setPosition,

};

export const Draw = connect<CanvasDrawStateProps, CanvasDrawActionProps, CanvasDrawOwnProps, AppState>(
    mapStateToProps, mapDispatchToProps
)(CanvasDrawComponent);
