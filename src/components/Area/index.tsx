import * as React from "react";
import {connect, MapDispatchToProps, MapStateToProps} from "react-redux";
import {AppState} from "../../store";
import {EToolType, selectionTools} from "../../store/tool/types";
import {Selection} from "./Selection";
import {CanvasLight} from "../_shared/Canvas/CanvasLight";
import "./area.scss";
import cn from "classnames";
import {RotationValue} from "../../store/patterns/rotating/types";
import {Segments, SelectionParams} from "../../store/patterns/selection/types";
import {EBrushType} from "../../store/brush/types";

export interface AreaStateProps {
    currentTool: EToolType
    brushType: EBrushType
    selectUnable: boolean
}

export interface AreaActionProps {
}

export interface AreaOwnProps {
    children?: React.ReactNode
    disabled?: boolean
    mask?: boolean
    name: any // нужен для маски выделения
    height: number
    width: number
    rotation?: RotationValue

    // imageValue: ImageData
    selectionValue: Segments
    selectionParams: SelectionParams

    onSelectionChange(selectionValue: Segments, bBox: SVGRect | null): void

    demonstration?: boolean

    onDemonstrationUnload?(): void

    onEnterDraw?(e?: any): void

    onLeaveDraw?(e?: any): void

    onCanvasRef?(canvas: HTMLCanvasElement): void
}

export interface AreaProps extends AreaStateProps, AreaActionProps, AreaOwnProps {

}

export interface AreaState {
    rotation?: RotationValue
    style?: any
    areaStyle?: any
    centerStyle?: any
    rotationCenterStyle?: any
    offsetCenterStyle?: any
}

const getAreaStyle = (rotation?: RotationValue, _width?: number, _height?: number) => rotation?.rotateDrawAreaElement ? {
    transform: `translateX(${rotation.offset.xd}px) translateY(${-rotation.offset.yd}px)`,
} : undefined;

const getStyle = (rotation: RotationValue | undefined, width: number, height: number) => rotation?.rotateDrawAreaElement ? {
    transformOrigin: `${width / 2 + rotation.offset?.xc}px ${height / 2 - rotation.offset?.yc}px`,
    transform: `rotate(${rotation.angle}deg)`,
} : undefined;
const getRotationCenterStyle = (rotation: RotationValue | undefined, width: number, height: number) => rotation?.rotateDrawAreaElement ? {
    transform: `translateX(${width / 2 + rotation.offset?.xc}px) translateY(${height / 2 - rotation.offset?.yc}px)`,
} : undefined;
const getOffsetCenterStyle = (rotation: RotationValue | undefined, width: number, height: number) => rotation?.rotateDrawAreaElement ? {
    transform: `translateX(${width / 2 - rotation.offset?.xd}px) translateY(${height / 2 + rotation.offset?.yd}px)`,
} : undefined;
const getCenterStyle = (rotation: RotationValue | undefined, width: number, height: number) => rotation?.rotateDrawAreaElement ? {
    transform: `translateX(${width / 2}px) translateY(${height / 2}px)`,
} : undefined;

const AreaComponent: React.FunctionComponent<AreaProps> = React.memo((props) => {
    const {
        mask,
        currentTool,
        brushType,
        name,
        height,
        width,
        selectionValue,
        selectionParams,
        onSelectionChange,
        rotation,
        disabled,
        selectUnable,
        children,
        onCanvasRef
    } = props;

    const areaStyle = getAreaStyle(rotation, width, height);
    const style = getStyle(rotation, width, height);
    const rotationCenterStyle = getRotationCenterStyle(rotation, width, height);
    const offsetCenterStyle = getOffsetCenterStyle(rotation, width, height);
    const centerStyle = getCenterStyle(rotation, width, height);

    const isSelectionTool = selectionTools.indexOf(currentTool) !== -1;
    return (
        <div
            style={areaStyle}
            className={cn("area", {
                'area-selection-on': isSelectionTool,
                mask,
                disabled,
            })}
        >
            <CanvasLight
                name={name}
                disabled={disabled}
                style={style}
                onCanvasRef={onCanvasRef}
            >
                <Selection
                    isUnable={selectUnable}
                    isActive={isSelectionTool}
                    name={name}
                    width={width}
                    height={height}
                    value={selectionValue}
                    params={selectionParams}
                    onChange={onSelectionChange}
                    transparent={currentTool === EToolType.Brush && brushType === EBrushType.Select}
                />
            </CanvasLight>
            {rotation?.changing && (
                <>
                    <div
                        className={'area-center'}
                        style={rotationCenterStyle}
                    />
                    <div
                        className={'area-center'}
                        style={offsetCenterStyle}
                    />
                    <div
                        className={'area-center'}
                        style={centerStyle}
                    />
                </>
            )}
            {children}
        </div>
    );
});

const mapStateToProps: MapStateToProps<AreaStateProps, AreaOwnProps, AppState> = (state) => ({
    currentTool: state.tool.current,
    brushType: state.brush.params.brushType,
    selectUnable: false,//state.tool.current === EToolType.Line
});

const mapDispatchToProps: MapDispatchToProps<AreaActionProps, AreaOwnProps> = {};

export const Area = connect<AreaStateProps, AreaActionProps, AreaOwnProps, AppState>(
    mapStateToProps,
    mapDispatchToProps
)(AreaComponent);
