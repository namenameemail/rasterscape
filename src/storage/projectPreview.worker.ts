import {getPatternPreviewsFromPayload} from './projectPatternPreviews';
import {createProjectPreviewImage} from './projectPreviewImage';
import {getProjectRecord, ProjectPreviewRecord, putProjectPreviewIfMissing} from './projectsIdb';
import {ProjectPayloadV1} from './projectTypes';

export type ProjectPreviewRequest = {
    projectId: string
}

export type ProjectPreviewResponse = {
    projectId: string
    record: ProjectPreviewRecord | null
}

async function buildProjectPreview(projectId: string): Promise<ProjectPreviewRecord | null> {
    const project = await getProjectRecord(projectId);
    if (!project) {
        return null;
    }

    const payload = JSON.parse(new TextDecoder().decode(project.payload)) as ProjectPayloadV1;

    return putProjectPreviewIfMissing({
        projectId,
        patterns: getPatternPreviewsFromPayload(payload).map(({id, imageData}) => ({
            id,
            image: imageData ? createProjectPreviewImage(imageData) : null,
        })),
    });
}

self.onmessage = (event: MessageEvent<ProjectPreviewRequest>) => {
    const {projectId} = event.data;

    buildProjectPreview(projectId).then(
        record => self.postMessage({projectId, record} as ProjectPreviewResponse),
        () => self.postMessage({projectId, record: null} as ProjectPreviewResponse),
    );
};
