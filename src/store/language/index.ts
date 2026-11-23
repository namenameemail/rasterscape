import {handleActions} from "redux-actions";
import i18n from "./translations";
import {AppDispatch} from "../index";

const isLanguage = (action: unknown): action is {value: string} =>
    typeof action === 'object' && !!action && 'value' in action && typeof action.value === 'string'

export enum ELanguageAction {
    SET = "language/set",
}

export type LanguageState = string;

export const languageReducer = handleActions<LanguageState>({
    [ELanguageAction.SET]: (state, action) => isLanguage(action) ? action.value : state,
}, i18n.language);

export const setLanguage = (value: string) => (dispatch: AppDispatch) => {
    localStorage.setItem('lang', value);
    dispatch({type: ELanguageAction.SET, value})
};