import { PatternService } from "../PatternService";
import { AppState } from "../../../index";
import { AnyAction, Store } from "redux";
import { PatternState } from "../../pattern/types";
import { pushPosition, resetPosition } from "../../../position";
import { ThunkDispatch } from "redux-thunk";

export class PatternStoreService {
    patternService: PatternService;
    store: Store<AppState, any>;

    constructor(patternService: PatternService, store: Store<AppState, any>) {
        this.patternService = patternService;
        this.store = store;
    }

    dispatchPushPosition = (e: MouseEvent) => {
        (this.store.dispatch as ThunkDispatch<AppState, undefined, AnyAction>)(pushPosition(this.patternService.patternId, e.offsetX, e.offsetY))
    };

    dispatchResetPosition = () => {
        (this.store.dispatch as ThunkDispatch<AppState, undefined, AnyAction>)(resetPosition(this.patternService.patternId));
    };

    getState = (): AppState => {
        return this.store.getState();
    };

    getPatternState = (): PatternState => {
        return this.store.getState().patterns[this.patternService.patternId];
    };
}

