import {createSelector} from "reselect";
import {AppState} from "../index";
import {ChangeFunctionConstants, ECFType} from "./types";
import {ChangeFunctionsConstants} from "./reducer";

export const getCFs = (state: AppState) => state.changeFunctions.functions || {};
export const getCFsConsts = (state: AppState) => state.changeFunctions.functionsConstants || {};
export const getCFList = (state: AppState) => state.changeFunctions.namesList || [];


export const getChangeFunctionsSelectItemsNumber = createSelector(
    [getCFsConsts],
    (cfs: ChangeFunctionsConstants): ChangeFunctionConstants[] => Object.values(cfs)
        .filter(cf => [ECFType.FXY, ECFType.WAVE].indexOf(cf.type) !== -1)
);

export const getChangeFunctionsSelectItemsVideo = createSelector(
    [getCFsConsts],
    (cfs: ChangeFunctionsConstants): ChangeFunctionConstants[] => Object.values(cfs)
        .filter(cf => [ECFType.FXY, ECFType.DEPTH].indexOf(cf.type) !== -1)
);