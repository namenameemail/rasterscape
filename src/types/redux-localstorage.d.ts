declare module 'redux-localstorage' {
    import {StoreEnhancer} from 'redux'

    export default function persistState(paths?: string | string[], config?: object): StoreEnhancer
}
