import {BrushPatternParams, EBrushType} from "./types";
import {arrayToSelectItems} from "../../utils/utils";
import {BrushState} from "./reducer";

export const brushTypeSelectItems = arrayToSelectItems(Object.values(EBrushType));

export const setParamsByType = (_type: EBrushType) => (state: BrushState, action: {params?: Partial<BrushPatternParams>}) => {
    const params = {
        ...state.params,
        paramsByType: {
            ...state.params.paramsByType,
            [EBrushType.Pattern]: {
                ...state.params.paramsByType[EBrushType.Pattern],
                ...action.params
            }
        },
    };
    return {
        ...state,
        params,
    }
};
