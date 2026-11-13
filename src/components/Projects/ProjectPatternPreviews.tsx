import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {patternsService} from '../../store';
import {loadProjectPreview} from '../../storage/projectPreviewClient';
import {PROJECT_PREVIEW_SIZE} from '../../storage/projectPreviewImage';
import {ProjectPreviewRecord} from '../../storage/projectsIdb';
import {drawLivePatternPreview, drawStoredPatternPreview} from '../../utils/patternPreviewDraw';

type PreviewItem = ProjectPreviewRecord['patterns'][number];

export interface ProjectPatternPreviewsProps {
    projectId: string
    isCurrentProject: boolean
}

export const ProjectPatternPreviews: React.FC<ProjectPatternPreviewsProps> = ({
    projectId,
    isCurrentProject,
}) => {
    const {t} = useTranslation('common');
    const [previews, setPreviews] = React.useState<PreviewItem[] | null>(null);
    const canvasRefs = React.useRef(new Map<string, HTMLCanvasElement>());

    React.useEffect(() => {
        if (isCurrentProject) {
            setPreviews(Object.keys(patternsService.pattern).map(id => ({id, image: null})));
            return;
        }

        let cancelled = false;
        setPreviews(null);

        loadProjectPreview(projectId).then((record) => {
            if (!cancelled) {
                setPreviews(record?.patterns ?? []);
            }
        });

        return () => {
            cancelled = true;
        };
    }, [projectId, isCurrentProject]);

    React.useLayoutEffect(() => {
        previews?.forEach(({id, image}) => {
            const canvas = canvasRefs.current.get(id);

            if (!canvas) {
                return;
            }

            if (isCurrentProject) {
                drawLivePatternPreview(canvas, id);
            } else {
                drawStoredPatternPreview(canvas, image);
            }
        });
    }, [previews, isCurrentProject]);

    const setCanvasRef = React.useCallback((patternId: string, canvas: HTMLCanvasElement | null) => {
        if (canvas) {
            canvasRefs.current.set(patternId, canvas);
        } else {
            canvasRefs.current.delete(patternId);
        }
    }, []);

    if (!previews?.length) {
        return (
            <div className="projects-panel-item-previews">
                {previews && (
                    <span className="projects-panel-item-previews-empty">
                        {t('projects.noPatterns')}
                    </span>
                )}
            </div>
        );
    }

    return (
        <div className="projects-panel-item-previews">
            {previews.map(({id}) => (
                <canvas
                    key={id}
                    className="projects-panel-item-preview"
                    width={PROJECT_PREVIEW_SIZE}
                    height={PROJECT_PREVIEW_SIZE}
                    ref={(canvas) => setCanvasRef(id, canvas)}
                />
            ))}
        </div>
    );
};
