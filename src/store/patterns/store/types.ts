// STORE STORE STORE STORE STORE STORE STORE STORE STORE STORE STORE STORE

import {CanvasState} from "../../../utils/canvas/types";
import {FunctionState} from "../../../utils/patterns/function";

export interface StoreParams {

}

export type StoreState = FunctionState<CanvasState | null, StoreParams>;