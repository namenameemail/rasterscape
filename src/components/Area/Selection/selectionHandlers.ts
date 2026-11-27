import {pointsDistance} from "../../../utils/geometry";
import {
    EPathModeType,
    ESegType,
    getLastSlice,
    getNearestSegment,
    NearestSegmentData,
    Path,
} from "../../../utils/path";
import {ESelectionMode} from "../../../store/selectTool/types";
import {Segments} from "../../../store/patterns/selection/types";
import {firstPoint, HANDLER_SIZE} from "./selectionHelpers";
import {CanvasSelectionProps, CanvasSelectionState, SelectionCursorType} from "./selectionTypes";

export interface SelectionHandlerApi {
    getState(): CanvasSelectionState
    getProps(): CanvasSelectionProps
    setState(
        update: Partial<CanvasSelectionState> | ((state: CanvasSelectionState) => Partial<CanvasSelectionState>),
        commit?: boolean,
    ): void
    line(path: Segments, source: Segments): Segments
}

interface SelectionToolHandler {
    down(e: MouseEvent): void
    up(e: MouseEvent): void
    drag(e: MouseEvent): void
    exit(mode: ESelectionMode): void
    move?(e: MouseEvent): void
}

export type SelectionHandlers = {[mode: string]: SelectionToolHandler}

const closeOpenPath = (api: SelectionHandlerApi, nextMode: ESelectionMode) => {
    const {path} = api.getState();
    if (path && path.length && path[path.length - 1].type !== ESegType.Z && nextMode !== ESelectionMode.Points) {
        api.setState(({path}) => ({
            curvePath: [],
            path: Path[EPathModeType.Z](path),
            currentSliceN: path.filter(({type}) => type === ESegType.M).length,
        }), true);
    }
}

export const createSelectionHandlers = (api: SelectionHandlerApi): SelectionHandlers => ({
    [ESelectionMode.Rect]: {
        down: e => {
            const {path} = api.getState();
            const {selectToolParams: {autoReset}} = api.getProps();

            if (!autoReset) {
                if (path.length) {
                    const nearest: NearestSegmentData | undefined = getNearestSegment(path, e.offsetX, e.offsetY);

                    if (nearest && nearest.distance < HANDLER_SIZE * 2) {
                        const slice = nearest.slice
                        const sliceN = nearest.sliceN
                        if (!slice || sliceN == null) return

                        if (slice.length !== 5) {
                            api.setState(state => ({
                                startX: e.offsetX,
                                startY: e.offsetY,
                                offsetX: 0,
                                offsetY: 0,
                                currentSliceN: sliceN,
                                path: Path[EPathModeType.Rect](state.path, [e.offsetX, e.offsetY, e.offsetX, e.offsetY], sliceN),
                            }));
                            return
                        }

                        const values = nearest.segment.values
                        const startInSlice = nearest.startInSlice
                        if (!values || values.length < 2 || startInSlice == null) return
                        const opposite = slice[(startInSlice + 2) % 4]?.values
                        if (!opposite || opposite.length < 2) return

                        const offsetX = values[0] - e.offsetX;
                        const offsetY = values[1] - e.offsetY;
                        const startX = opposite[0];
                        const startY = opposite[1];

                        api.setState(state => ({
                            startX, startY,
                            offsetX, offsetY,
                            currentSliceN: sliceN,
                            path: Path[EPathModeType.Rect](state.path, [startX, startY, e.offsetX + offsetX, e.offsetY + offsetY], sliceN),
                        }));
                        return
                    }
                }
                api.setState(({currentSliceN, path}) => ({
                    offsetX: 0,
                    offsetY: 0,
                    startX: e.offsetX,
                    startY: e.offsetY,
                    path: Path[EPathModeType.Rect](path, [e.offsetX, e.offsetY, e.offsetX, e.offsetY], currentSliceN),
                }));
            } else {
                api.setState(() => ({
                    currentSliceN: 0,
                    offsetX: 0,
                    offsetY: 0,
                    startX: e.offsetX,
                    startY: e.offsetY,
                    path: Path[EPathModeType.Rect]([], [e.offsetX, e.offsetY, e.offsetX, e.offsetY], 0),
                }));
            }
        },
        drag: e => {
            api.setState(({path, startX, startY, currentSliceN}) => ({
                path: Path[EPathModeType.Rect](path, [startX, startY, e.offsetX, e.offsetY], currentSliceN),
            }));
        },
        up: () => {
            api.setState(state => ({
                startX: 0, startY: 0, offsetX: 0, offsetY: 0,
                currentSliceN: state.path.filter(({type}) => type === ESegType.M).length,
            }), true);
        },
        exit: (_nextMode) => {
        },
    },
    [ESelectionMode.SimplePoints]: {
        down: e => {
            const {path, curvePath} = api.getState();

            if (!path.length || path[path.length - 1].type === ESegType.Z) {
                api.setState(({path}) => ({
                    path: Path[EPathModeType.M](path, [e.offsetX, e.offsetY]),
                }));
            } else {
                if (curvePath.length) {
                    api.setState(({path, currentSliceN}) => ({
                        curvePath: [],
                        path: Path[EPathModeType.Slice](path, curvePath, currentSliceN),
                    }))
                }

                const subFirst = firstPoint(path)
                if (!subFirst) return

                if (pointsDistance(e.offsetX, e.offsetY, subFirst[0], subFirst[1]) < HANDLER_SIZE * 2) {
                    api.setState(({path}) => ({
                        path: Path[EPathModeType.Z](path),
                        currentSliceN: path.filter(({type}) => type === ESegType.M).length,
                    }), true);
                } else {
                    api.setState(({path}) => ({
                        path: Path[EPathModeType.L](path, [e.offsetX, e.offsetY]),
                    }));
                }
            }
        },
        drag: () => undefined,
        up: () => undefined,
        exit: (nextMode) => {
            closeOpenPath(api, nextMode)
        },
    },
    [ESelectionMode.Points]: {
        down: e => {
            const {path, curvePath} = api.getState();
            const {selectToolParams: {autoReset}} = api.getProps();

            if (!path.length) {
                const nextCurvePath = Path[EPathModeType.M](api.getState().curvePath, [e.offsetX, e.offsetY]);
                api.setState(({path}) => ({
                    curvePath: nextCurvePath,
                    path: Path[EPathModeType.M](path, [e.offsetX, e.offsetY]),
                }));
            } else if (path[path.length - 1].type === ESegType.Z) {
                const nextCurvePath = Path[EPathModeType.M](api.getState().curvePath, [e.offsetX, e.offsetY]);
                if (autoReset) {
                    api.setState(() => ({
                        curvePath: nextCurvePath,
                        path: Path[EPathModeType.M]([], [e.offsetX, e.offsetY]),
                    }));
                } else {
                    api.setState(({path}) => ({
                        curvePath: nextCurvePath,
                        path: Path[EPathModeType.M](path, [e.offsetX, e.offsetY]),
                    }));
                }
            } else {
                if (!curvePath.length) {
                    api.setState(({path}) => ({curvePath: getLastSlice(path)}))
                }
                const subFirst = firstPoint(path)
                if (!subFirst) return

                if (pointsDistance(e.offsetX, e.offsetY, subFirst[0], subFirst[1]) < HANDLER_SIZE * 2) {
                    api.setState(({path, curvePath}) => {
                        let newCurvePath = Path[EPathModeType.L](curvePath, [subFirst[0], subFirst[1]]);
                        newCurvePath = Path[EPathModeType.Z](newCurvePath);
                        return {
                            curvePath: [],
                            path: Path[EPathModeType.Z](api.line(path, newCurvePath)),
                            currentSliceN: path.filter(({type}) => type === ESegType.M).length,
                            cursor: SelectionCursorType.def,
                        }
                    }, true);
                } else {
                    api.setState(({path, curvePath}) => {
                        const newCurvePath = Path[EPathModeType.L](curvePath, [e.offsetX, e.offsetY]);
                        return {
                            curvePath: newCurvePath,
                            path: api.line(path, newCurvePath),
                        }
                    });
                }
            }
        },
        drag: () => undefined,
        up: () => undefined,
        exit: (nextMode) => {
            closeOpenPath(api, nextMode)
        },
        move: (e) => {
            const {path, cursor} = api.getState();

            if (!path.length || path[path.length - 1].type === ESegType.Z) {
                if (cursor !== SelectionCursorType.def)
                    api.setState({cursor: SelectionCursorType.def});
                return;
            }

            const subFirst = firstPoint(path)
            if (subFirst && pointsDistance(e.offsetX, e.offsetY, subFirst[0], subFirst[1]) < HANDLER_SIZE * 2) {
                if (cursor !== SelectionCursorType.end)
                    api.setState({cursor: SelectionCursorType.end});
            } else {
                if (cursor !== SelectionCursorType.def)
                    api.setState({cursor: SelectionCursorType.def});
            }
        },
    },
    [ESelectionMode.Line]: {
        down: e => {
            const {selectToolParams: {autoReset}} = api.getProps();
            api.setState(({path}) => ({
                path: Path[EPathModeType.M](autoReset ? [] : path, [e.offsetX, e.offsetY]),
            }));
        },
        drag: e => {
            api.setState(({path}) => ({
                path: Path[EPathModeType.L](path, [e.offsetX, e.offsetY]),
            }));
        },
        up: () => {
            api.setState(({path}) => ({
                path: Path[EPathModeType.Z](path),
                currentSliceN: path.filter(({type}) => type === ESegType.M).length,
            }), true);
        },
        exit: (_nextMode) => {
        },
    },
})
