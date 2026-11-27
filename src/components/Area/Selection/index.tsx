import * as React from "react";
import {SVG} from "../../_shared/SVG";
import {ESegType} from "../../../utils/path";
import {connect, MapDispatchToProps, MapStateToProps} from "react-redux";
import {AppState} from "../../../store";
import classNames from "classnames";
import "./selection.scss"
import {applyCurveLine, firstPoint, pathStateFromValue, writePath} from "./selectionHelpers";
import {
    CanvasSelectionActionProps,
    CanvasSelectionOwnProps,
    CanvasSelectionProps,
    CanvasSelectionState,
    CanvasSelectionStateProps,
    SelectionCursorType,
} from "./selectionTypes";
import {createSelectionHandlers, SelectionHandlerApi, SelectionHandlers} from "./selectionHandlers";

export {selectionModesSelectItems, curveTypesSelectItems} from "./selectionHelpers"
export {SelectionCursorType} from "./selectionTypes"
export type {
    CanvasSelectionStateProps,
    CanvasSelectionActionProps,
    CanvasSelectionOwnProps,
    CanvasSelectionProps,
    CanvasSelectionState,
} from "./selectionTypes"

const createSelectionState = (value: CanvasSelectionProps["value"]): CanvasSelectionState => ({
    startX: 0,
    startY: 0,
    offsetX: 0,
    offsetY: 0,
    points: [],
    closed: true,
    path: [],
    prevPath: null,
    curvePath: [],
    currentSliceN: 0,
    cursor: SelectionCursorType.def,
    ...(Array.isArray(value) ? pathStateFromValue(value) : {}),
})

const CanvasSelectionComponent = React.memo(function CanvasSelectionComponent(props: CanvasSelectionProps) {
    const {value} = props
    const [state, setState] = React.useState(() => createSelectionState(value))
    const stateRef = React.useRef(state)
    stateRef.current = state
    const propsRef = React.useRef(props)
    propsRef.current = props
    const pendingCommit = React.useRef(false)
    const pathRef = React.useRef<SVGPathElement>(null)
    const pathRefWhiteDash = React.useRef<SVGPathElement>(null)
    const maskPathRef = React.useRef<SVGPathElement>(null)
    const maskRef = React.useRef<SVGMaskElement>(null)
    const handlersRef = React.useRef<SelectionHandlers | null>(null)
    const modeRef = React.useRef(props.selectToolParams.mode)

    if (Array.isArray(value) && value !== state.prevPath) {
        setState(prev => ({
            ...prev,
            ...pathStateFromValue(value),
        }))
    }

    let handlers = handlersRef.current
    if (!handlers) {
        const api: SelectionHandlerApi = {
            getState: () => stateRef.current,
            getProps: () => propsRef.current,
            setState: (update, commit) => {
                if (commit) pendingCommit.current = true
                setState(prev => ({
                    ...prev,
                    ...(typeof update === "function" ? update(prev) : update),
                }))
            },
            line: (path, source) => applyCurveLine(
                path,
                source,
                propsRef.current.selectToolParams,
                stateRef.current.currentSliceN,
            ),
        }
        handlers = createSelectionHandlers(api)
        handlersRef.current = handlers
    }

    React.useLayoutEffect(() => {
        const path = stateRef.current.path
        writePath(maskPathRef.current, path)
        writePath(pathRef.current, path)
        writePath(pathRefWhiteDash.current, path)
        if (!pendingCommit.current) return
        pendingCommit.current = false
        const {onChange} = propsRef.current
        const mask = maskPathRef.current
        onChange && onChange(path, mask ? mask.getBBox() : null)
    })

    React.useLayoutEffect(() => {
        const active = handlersRef.current
        if (!active) return
        const mode = propsRef.current.selectToolParams.mode
        if (modeRef.current === mode) return
        const prev = modeRef.current
        modeRef.current = mode
        active[prev].exit(mode)
    })

    const {
        width, height,
        selectToolParams: {mode},
        isActive, isUnable,
        name, style,
        transparent,
    } = props
    const {path} = state
    const subFirst = path.length && path[path.length - 1].type !== ESegType.Z ? firstPoint(path) : undefined
    const tool = handlers[mode]

    return (
        <div
            style={style}
            className={classNames("selection", {
                ["selectionActive"]: isActive,
                ["selectionUnable"]: isUnable,
                ["cursorEnd"]: state.cursor === SelectionCursorType.end,
            })}>
            <SVG
                width={width}
                height={height}
                onMove={tool.move}
                onDown={tool.down}
                onDrag={tool.drag}
                onUp={tool.up}>
                {path && path.length && <>
                    <mask
                        id={`selectionMask${name}`}
                        ref={maskRef}>
                        <rect
                            x="0" y="0"
                            width={width}
                            height={height}
                            fill="white"
                        />
                        <path
                            ref={maskPathRef}
                            fillOpacity={1}
                            fill="black"
                        />
                    </mask>
                    {!transparent && (
                        <rect
                            x="0" y="0"
                            width={width}
                            height={height}
                            fill="black"
                            fillOpacity={0.2}
                            mask={`url(#selectionMask${name})`}
                        />
                    )}
                    <path
                        ref={pathRef}
                        fillOpacity={0}
                        fill="black"
                        className={"selection-path"}
                    />
                    <path
                        ref={pathRefWhiteDash}
                        fillOpacity={0}
                        fill="black"
                        className={"selection-path-white-dash"}
                    />
                    {(subFirst) && (
                        <rect
                            x={subFirst[0] - 2}
                            y={subFirst[1] - 2}
                            width={4}
                            height={4}
                            fillOpacity={1}
                            fill="white"
                            stroke={"black"}
                            strokeWidth={1}
                        />
                    )}
                </>}
            </SVG>
        </div>
    )
})

const mapStateToProps: MapStateToProps<CanvasSelectionStateProps, CanvasSelectionOwnProps, AppState> = state => ({
    selectToolParams: state.selectTool.params,
    currentTool: state.tool.current,
});

const mapDispatchToProps: MapDispatchToProps<CanvasSelectionActionProps, CanvasSelectionOwnProps> = {};

export const Selection = connect<CanvasSelectionStateProps, CanvasSelectionActionProps, CanvasSelectionOwnProps, AppState>(
    mapStateToProps, mapDispatchToProps
)(CanvasSelectionComponent);
