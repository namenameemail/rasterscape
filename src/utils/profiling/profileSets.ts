import type {NameMatcher, RecordSet} from 'vite-dev-profiler'

export type ProfileSetId = 'frame' | 'save' | 'all'

export const ACTIVE_SET_STORAGE_KEY = 'rs:profile:set'

export const PROFILE_SET_IDS: ProfileSetId[] = ['frame', 'save', 'all']

export const PROFILE_SET_LABELS: Record<ProfileSetId, string> = {
    frame: 'Frame',
    save: 'Save',
    all: 'All',
}

export const RECORD_SETS: RecordSet[] = [
    {
        id: 'save',
        label: 'Save',
        prefixes: ['projects.'],
        names: ['canvas.downloadGpu'],
    },
    {
        id: 'frame',
        label: 'Frame',
        prefixes: ['video.', 'canvas.', 'draw.', 'values.', 'platformer.', 'frame.'],
    },
    {
        id: 'all',
        label: 'All',
    },
]

export const ALWAYS_RECORD: NameMatcher = {
    prefixes: ['projects.open'],
}

export const isProfileSetId = (value: string | null): value is ProfileSetId =>
    value === 'frame' || value === 'save' || value === 'all'
