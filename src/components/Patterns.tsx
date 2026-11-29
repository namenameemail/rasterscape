import * as React from "react";
import {connect, MapDispatchToProps, MapStateToProps} from "react-redux";
import {AppState} from "../store";
import {
    addPattern,
    removePattern
} from "../store/patterns/actions";
import {Pattern} from "./Pattern/";
import {PatternConfig} from "../store/patterns/pattern/types";
import {setMaskParams} from "../store/patterns/mask/actions";
import {updateSelection} from "../store/patterns/selection/actions";
import {load, save} from "../store/patterns/import/actions";
import {setHeight, setWidth} from "../store/patterns/pattern/actions";
import {MaskParams} from "../store/patterns/mask/types";
import {Segments} from "../store/patterns/selection/types";
import {setActivePattern} from "../store/activePattern";
import {shallowArrayEqual, stableResult} from "../utils/stableResult";
import {PatternNavigationBar} from "./PatternNavigationBar";
import cn from "classnames";
import '../styles/patternWorkspace.scss';

export interface PatternsStateProps {
    patternsIds: string[]
    activePatternId: string | null
    currentProjectId: string | null
}

export interface PatternsActionProps {
    addPattern(config?: PatternConfig): void

    removePattern(id: string): void

    setMaskParams(id: string, params: MaskParams): void

    updateSelection(id: string, value: Segments, bBox: SVGRect | null): void

    setWidth(id: string, value: number): void

    setHeight(id: string, value: number): void


    save(id: string): void

    load(id: string, image: HTMLImageElement): void

    setActivePattern(patternId: string | null): void

}

export interface PatternsOwnProps {

}

export interface PatternsProps extends PatternsStateProps, PatternsActionProps, PatternsOwnProps {

}

export interface PatternsState {

}

const ensureActivePattern = (
    patternsIds: string[],
    activePatternId: string | null,
    setActive: PatternsActionProps['setActivePattern'],
) => {
    if (!patternsIds.length) {
        if (activePatternId !== null) {
            setActive(null);
        }
        return;
    }

    if (!activePatternId || !patternsIds.includes(activePatternId)) {
        setActive(patternsIds[0]);
    }
};

const PatternsComponent: React.FunctionComponent<PatternsProps> = React.memo((props) => {
    const {
        patternsIds, removePattern,
        updateSelection, setWidth,
        setHeight,
        save, load,
        activePatternId,
        currentProjectId,
        setActivePattern: setActive,
    } = props;

    React.useEffect(() => {
        ensureActivePattern(patternsIds, activePatternId, setActive);
    }, [patternsIds, activePatternId, setActive]);

    const projectKey = currentProjectId ?? 'none';
    return (
        <div className="pattern-workspace" key={projectKey}>
            <div className="pattern-stage">
                {patternsIds.map((id, index) => {
                    return (
                        <div
                            key={id}
                            className={cn('pattern-slot', {
                                'pattern-slot--active': id === activePatternId,
                            })}
                        >
                            <Pattern
                                id={id}
                                index={index}
                                visible={id === activePatternId}

                                onSelectionChange={updateSelection}
                                onRemove={removePattern}
                                onSetWidth={setWidth}
                                onSetHeight={setHeight}

                                onSave={save}
                                onLoad={load}
                            />
                        </div>
                    );
                })}
            </div>
            <PatternNavigationBar/>
        </div>
    );
});


const keepPatternIds = stableResult(shallowArrayEqual<string>)

const mapStateToProps: MapStateToProps<PatternsStateProps, {}, AppState> = state => ({
    patternsIds: keepPatternIds(Object.keys(state.patterns)),
    activePatternId: state.activePattern.patternId,
    currentProjectId: state.projects.currentProjectId,
});

const mapDispatchToProps: MapDispatchToProps<PatternsActionProps, PatternsOwnProps> = {
    setMaskParams,
    addPattern,
    removePattern,
    updateSelection,
    setWidth,
    setHeight,
    save,
    load,
    setActivePattern,
};

export const Patterns = connect<PatternsStateProps, PatternsActionProps, PatternsOwnProps, AppState>(
    mapStateToProps,
    mapDispatchToProps
)(PatternsComponent);
