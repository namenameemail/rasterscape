import {createProfiler, type ProfileSummary} from 'vite-dev-profiler'
import {ACTIVE_SET_STORAGE_KEY, ALWAYS_RECORD, RECORD_SETS} from './profileSets'

export type {ProfileSummary}

export const profileLogger = createProfiler({
    isDev: import.meta.env.DEV,
    captureConsole: false,
    exposeToGlobal: false,
    requireDebugFlag: false,
    recordSets: RECORD_SETS,
    alwaysRecord: ALWAYS_RECORD,
    activeSetStorageKey: ACTIVE_SET_STORAGE_KEY,
})
