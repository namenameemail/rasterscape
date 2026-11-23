import { createStore, combineReducers, applyMiddleware, compose, Store } from "redux";
import thunk from 'redux-thunk';
import { TypedUseSelectorHook, useDispatch as useReduxDispatch, useSelector as useReduxSelector } from 'react-redux';
import persistState from 'redux-localstorage';

import { patternsReducer } from "./patterns/reducer";
import { ToolState, toolReducer } from "./tool/reducer";
import { BrushState, brushReducer } from "./brush/reducer";
import { LineState, lineReducer } from "./line/reducer";
import { SelectToolState, selectToolReducer } from "./selectTool/reducer";
import { ChangeFunctionsState, changeFunctionsReducer } from "./changeFunctions/reducer";
import { ChangingValuesState, changingValuesReducer } from "./changingValues/reducer";
import { changingReducer, ChangingState } from "./changing/reducer";
import { colorReducer, ColorState } from "./color/reducer";
import { changeReducer } from "./change/reducer";
import { fullscreenReducer, FullScreenState } from "./fullscreen";
import { languageReducer, LanguageState } from "./language";
import { PatternsState } from "./patterns/types";
import { tutorialReducer, TutorialState } from "./tutorial";
import { changeFunctionHighlightsReducer, ChangeFunctionHighlightsState } from "./changeFunctionsHighlights";
import { activePatternReducer, ActivePatternState } from "./activePattern";
import { optimizationReducer, OptimizationState } from "./optimization";
import { positionReducer, PositionState } from "./position";
import { HotkeysState } from "./hotkeys/types";
import { hotkeysReducer } from "./hotkeys/reducer";
import { PatternsService } from "./patterns/_service";
import { dependenciesReducer, DependenciesState } from "./dependencies";
import { projectsReducer } from "./projects/reducer";
import { ProjectsState } from "./projects/types";
import { projectAutosaveMiddleware } from "../storage/projectAutosave";

export interface AppState {
    fullScreen: FullScreenState
    optimization: OptimizationState
    language: LanguageState
    hotkeys: HotkeysState
    tutorial: TutorialState
    changeFunctionHighlights: ChangeFunctionHighlightsState

    patterns: PatternsState
    activePattern: ActivePatternState
    position: PositionState

    color: ColorState

    tool: ToolState
    brush: BrushState
    line: LineState

    selectTool: SelectToolState

    changeFunctions: ChangeFunctionsState
    changingValues: ChangingValuesState
    changing: ChangingState
    dependencies: DependenciesState
    projects: ProjectsState
}

const sliceReducer = combineReducers<AppState>({
    fullScreen: fullscreenReducer,
    optimization: optimizationReducer,
    language: languageReducer,
    hotkeys: hotkeysReducer,
    tutorial: tutorialReducer,
    changeFunctionHighlights: changeFunctionHighlightsReducer,

    patterns: patternsReducer,
    activePattern: activePatternReducer,
    position: positionReducer,

    color: colorReducer,

    tool: toolReducer,
    brush: brushReducer,
    line: lineReducer,

    selectTool: selectToolReducer,

    changeFunctions: changeFunctionsReducer,
    changingValues: changingValuesReducer,
    changing: changingReducer,
    dependencies: dependenciesReducer,
    projects: projectsReducer,
});

const rootReducer = (state: AppState | undefined, action: { type: string }): AppState =>
    changeReducer(sliceReducer(state, action), action);



export const store: Store<AppState, any> = createStore(
    rootReducer,
    compose(
        applyMiddleware(thunk, projectAutosaveMiddleware),
        persistState(['hotkeys']),
    )
);

export const patternsService = new PatternsService(store);

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export const useDispatch: () => AppDispatch = useReduxDispatch
export const useSelector: TypedUseSelectorHook<RootState> = useReduxSelector
