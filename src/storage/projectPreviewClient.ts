import type {ProjectPreviewRequest, ProjectPreviewResponse} from './projectPreview.worker';
import {getProjectPreview, ProjectPreviewRecord} from './projectsIdb';

type Waiter = (record: ProjectPreviewRecord | null) => void;

let worker: Worker | null = null;
let busy = false;
const queue: string[] = [];
const waiters = new Map<string, Promise<ProjectPreviewRecord | null>>();
const resolvers = new Map<string, Waiter>();

const scheduleIdle = (callback: () => void) => typeof window.requestIdleCallback === 'function'
    ? window.requestIdleCallback(callback)
    : window.setTimeout(callback, 1);

function settle(projectId: string, record: ProjectPreviewRecord | null): void {
    resolvers.get(projectId)?.(record);
    resolvers.delete(projectId);
    waiters.delete(projectId);
    busy = false;
    processNext();
}

function getWorker(): Worker {
    if (!worker) {
        worker = new Worker(new URL('./projectPreview.worker.ts', import.meta.url), {type: 'module'});
        worker.onmessage = (event: MessageEvent<ProjectPreviewResponse>) => {
            settle(event.data.projectId, event.data.record);
        };
        worker.onerror = () => {
            worker?.terminate();
            worker = null;
            resolvers.forEach(resolve => resolve(null));
            resolvers.clear();
            waiters.clear();
            queue.length = 0;
            busy = false;
        };
    }

    return worker;
}

function processNext(): void {
    if (busy || !queue.length) {
        return;
    }

    busy = true;
    scheduleIdle(() => {
        const projectId = queue.shift() as string;
        getWorker().postMessage({projectId} as ProjectPreviewRequest);
    });
}

function requestProjectPreview(projectId: string): Promise<ProjectPreviewRecord | null> {
    const existing = waiters.get(projectId);
    if (existing) {
        return existing;
    }

    const promise = new Promise<ProjectPreviewRecord | null>((resolve) => {
        resolvers.set(projectId, resolve);
    });
    waiters.set(projectId, promise);
    queue.push(projectId);
    processNext();

    return promise;
}

export async function loadProjectPreview(projectId: string): Promise<ProjectPreviewRecord | null> {
    return (await getProjectPreview(projectId)) ?? requestProjectPreview(projectId);
}
