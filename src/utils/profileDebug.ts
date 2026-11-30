import {createProfileDebug} from 'vite-dev-profiler'
import {profileLogger} from './profiling/ProfileLogger'

export function isProfileDebugEnabled(): boolean {
    try {
        return localStorage.getItem('rs:profile') === '1'
    } catch {
        return false
    }
}

export const profileDebug = createProfileDebug(profileLogger)
