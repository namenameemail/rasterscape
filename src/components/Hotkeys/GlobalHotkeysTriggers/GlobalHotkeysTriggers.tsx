import * as React from "react";
import { connect, MapDispatchToProps, MapStateToProps } from "react-redux";
import { AppState } from "../../../store";
import { AppHotkeyTrigger } from "./AppHotkeyTrigger";
import { redo, undo } from "../../../store/patterns/history/actions";
import { settingMode } from "../../../store/hotkeys/actions";
import { setFullScreen } from "../../../store/fullscreen";
import { toggleDemonstration } from "../../../store/patterns/demonstration/actions";
import { offOptimization, onOptimization } from "../../../store/optimization";
import { getImageFromClipboard } from "../../../utils/clipboard";
import { load, save } from "../../../store/patterns/import/actions";
import { copyPatternToClipboard, doublePattern } from "../../../store/patterns/pattern/actions";
import {
    clearSelectionIn,
    cutSelectionInToClipboard,
    selectAll,
    updateSelection
} from "../../../store/patterns/selection/actions";
import { PatternConfig } from "../../../store/patterns/pattern/types";
import { addPattern, removePattern } from "../../../store/patterns/actions";
import { shallowArrayEqual, stableResult } from "../../../utils/stableResult";
import {
    setActivePattern,
    startPatternDeleteHold,
    stopPatternDeleteHold,
    PATTERN_DELETE_HOLD_MS,
} from "../../../store/activePattern";
import { setProjectsPanelOpen } from "../../../store/projects/actions";
import { profileHotkeyAltP } from "../../../utils/profileHotkeys";
import keyboardjs from "keyboardjs";
import { imageToImageData } from "../../../utils/canvas/helpers/imageData";
import { Segments } from "../../../store/patterns/selection/types";

export interface GlobalHotkeysStateProps {
    activePatternId: string | null
    patternIds: string[]
    isSettingMode: boolean
    full: boolean
    optimization: boolean
    isProjectsPanelOpen: boolean
}

export interface GlobalHotkeysActionProps {
    undo(id: string): void
    redo(id: string): void
    settingMode(state: boolean): void
    setFullScreen(value: boolean): void
    toggleDemonstration(id: string): void
    onOptimization(): void
    offOptimization(): void
    cutPatternSelection(id: string): void
    addPattern(config?: PatternConfig): void
    cutPatternSelectionToClipboard(id: string): void
    selectAll(id: string): void
    updateSelection(id: string, value: Segments, bBox?: SVGRect | null): void
    load(id: string, image: HTMLImageElement): void
    save(id: string): void
    doublePattern(id: string): void
    copyToClipboard(id: string): void
    setActivePattern(patternId: string | null): void
    removePattern(id: string): void
    startPatternDeleteHold(patternId: string): void
    stopPatternDeleteHold(): void
    setProjectsPanelOpen(open: boolean): void
}

export interface GlobalHotkeysOwnProps {

}

export interface GlobalHotkeysProps extends GlobalHotkeysStateProps, GlobalHotkeysActionProps, GlobalHotkeysOwnProps {

}

const KEYS_UNDO = ['command + z', 'ctrl + z']
const KEYS_REDO = ['command + shift + z', 'ctrl + shift + z']
const KEYS_HOTKEYS_PANEL = ['option + k', 'alt + k']
const KEYS_PROJECTS_PANEL = ['option + p', 'alt + p']
const KEYS_DEMONSTRATION = ['option + w', 'alt + w']
const KEYS_OPTIMIZATION = ['option + o', 'alt + o']
const KEYS_DELETE_SELECTION = ['backspace', 'del']
const KEYS_CLEAR_SELECTION = ['option + d', 'alt + d']
const KEYS_SELECT_ALL = ['option + a', 'alt + a']
const KEYS_SAVE = ['option + s', 'alt + s']
const KEYS_COPY_PATTERN = ['option + c', 'alt + c']
const KEYS_SWITCH_PATTERN = '123456789'.split('')
const KEY_ADD_PATTERN = '='
const KEY_DELETE_PATTERN = '-'

const GlobalHotkeysComponent: React.FC<GlobalHotkeysProps> = (props) => {
    React.useEffect(() => {
        const logKeydown = (e: KeyboardEvent) => {
            if (!e.altKey || (e.key?.toLowerCase() !== 'p' && e.code !== 'KeyP')) {
                return;
            }

            profileHotkeyAltP('keydown window capture', {
                key: e.key,
                code: e.code,
                altKey: e.altKey,
                ctrlKey: e.ctrlKey,
                metaKey: e.metaKey,
                shiftKey: e.shiftKey,
                defaultPrevented: e.defaultPrevented,
                target: e.target instanceof Element ? e.target.nodeName : undefined,
                activeElement: document.activeElement?.nodeName,
            });
        };

        window.addEventListener('keydown', logKeydown, true);
        profileHotkeyAltP('debug listener mounted');

        return () => {
            window.removeEventListener('keydown', logKeydown, true);
            profileHotkeyAltP('debug listener unmounted');
        };
    }, []);

    const {
        activePatternId,
        patternIds,
        undo,
        redo,
        isSettingMode,
        settingMode,
        toggleDemonstration,
        isProjectsPanelOpen,
        setProjectsPanelOpen,

        optimization,
        onOptimization,
        offOptimization,
        cutPatternSelection,
        cutPatternSelectionToClipboard,
        updateSelection,
        load,
        save,
        doublePattern,
        addPattern,
        copyToClipboard,
        selectAll,
        setActivePattern,
        removePattern,
        startPatternDeleteHold,
        stopPatternDeleteHold,
    } = props;

    const deleteHoldTimerRef = React.useRef<number | null>(null);
    const deleteHoldPatternIdRef = React.useRef<string | null>(null);

    const clearDeleteHold = React.useCallback(() => {
        if (deleteHoldTimerRef.current !== null) {
            window.clearTimeout(deleteHoldTimerRef.current);
            deleteHoldTimerRef.current = null;
        }
        deleteHoldPatternIdRef.current = null;
        stopPatternDeleteHold();
    }, [stopPatternDeleteHold]);

    React.useEffect(() => () => {
        if (deleteHoldTimerRef.current !== null) {
            window.clearTimeout(deleteHoldTimerRef.current);
        }
    }, []);

    React.useEffect(() => {
        const handleWindowBlur = () => clearDeleteHold();
        window.addEventListener('blur', handleWindowBlur);
        return () => window.removeEventListener('blur', handleWindowBlur);
    }, [clearDeleteHold]);

    const receiveImageFromClipboard = React.useCallback((event: ClipboardEvent) => {
        getImageFromClipboard(event, (image) => {
            if (activePatternId) {
                load(activePatternId, image);
            } else {
                addPattern?.({
                    startImage: imageToImageData(image),
                    history: true,
                    selection: true,
                    repeating: false
                });
            }
        })
    }, [activePatternId, load, addPattern])

    React.useEffect(() => {
        document.addEventListener('paste', receiveImageFromClipboard);
        return () => {
            document.removeEventListener('paste', receiveImageFromClipboard);
        };
    }, [receiveImageFromClipboard]);

    const copyImageToClipboard = React.useCallback((_e: ClipboardEvent) => {
        const selection = window.getSelection()
        if (!selection) return
        if (!selection.toString()) {
            activePatternId && copyToClipboard(activePatternId);
        }
    }, [activePatternId, copyToClipboard])

    React.useEffect(() => {
        document.addEventListener('copy', copyImageToClipboard);
        return () => {
            document.removeEventListener('copy', copyImageToClipboard);
        };
    }, [copyImageToClipboard]);

    const cutImageToClipboard = React.useCallback((_e: ClipboardEvent) => {
        const selection = window.getSelection()
        if (!selection) return
        if (!selection.toString()) {
            activePatternId && cutPatternSelectionToClipboard(activePatternId);
        }
    }, [activePatternId, cutPatternSelectionToClipboard])

    React.useEffect(() => {
        document.addEventListener('cut', cutImageToClipboard);
        return () => {
            document.removeEventListener('cut', cutImageToClipboard);
        };
    }, [cutImageToClipboard]);

    const handleUndo = React.useCallback((e: keyboardjs.KeyEvent, _keys?: string | string[]) => {
        e.preventDefault();
        activePatternId && undo(activePatternId);
    }, [activePatternId, undo]);

    const handleRedo = React.useCallback((e: keyboardjs.KeyEvent, _keys?: string | string[]) => {
        e.preventDefault();
        activePatternId && redo(activePatternId);
    }, [activePatternId, redo]);

    const toggleHotkeys = React.useCallback((e: keyboardjs.KeyEvent) => {
        e.preventDefault();
        settingMode(!isSettingMode);
    }, [isSettingMode, settingMode]);

    const toggleProjectsPanel = React.useCallback((e: keyboardjs.KeyEvent) => {
        profileHotkeyAltP('toggle projects panel', {
            isProjectsPanelOpen,
            defaultPrevented: e?.defaultPrevented,
        });
        e.preventDefault();
        setProjectsPanelOpen(!isProjectsPanelOpen);
    }, [isProjectsPanelOpen, setProjectsPanelOpen]);

    const handleToggleDemonstration = React.useCallback((e: keyboardjs.KeyEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (!activePatternId) return
        toggleDemonstration(activePatternId);
    }, [activePatternId, toggleDemonstration]);

    const handleToggleOptimization = React.useCallback((e: keyboardjs.KeyEvent) => {
        e.preventDefault();
        optimization ? offOptimization() : onOptimization();
    }, [onOptimization, offOptimization, optimization]);

    const handleDeleteSelected = React.useCallback((e: keyboardjs.KeyEvent) => {
        e.preventDefault();
        if (!activePatternId) return
        cutPatternSelection(activePatternId);
    }, [cutPatternSelection, activePatternId]);

    const handleClearSelection = React.useCallback((e: keyboardjs.KeyEvent) => {
        e.preventDefault();
        if (!activePatternId) return
        updateSelection(activePatternId, [], null);
    }, [updateSelection, activePatternId]);

    const handleSave = React.useCallback((e: keyboardjs.KeyEvent) => {
        e.preventDefault();
        if (!activePatternId) return
        save(activePatternId);
    }, [save, activePatternId]);

    const handleCopy = React.useCallback((e: keyboardjs.KeyEvent) => {
        e.preventDefault();
        if (!activePatternId) return
        doublePattern(activePatternId);
    }, [doublePattern, activePatternId]);

    const handleSelectAll = React.useCallback((e: keyboardjs.KeyEvent) => {
        e.preventDefault();
        activePatternId && selectAll(activePatternId);
    }, [selectAll, activePatternId]);

    const handleSwitchToPattern = React.useCallback((e: keyboardjs.KeyEvent) => {
        if (e.altKey || e.ctrlKey || e.metaKey) {
            return;
        }
        e.preventDefault();
        const index = +e.key - 1;
        const patternId = patternIds[index];
        if (patternId) {
            setActivePattern(patternId);
        }
    }, [patternIds, setActivePattern]);

    const handleAddPattern = React.useCallback((e: keyboardjs.KeyEvent) => {
        if (e.shiftKey || e.altKey || e.ctrlKey || e.metaKey) {
            return;
        }
        e.preventDefault();
        addPattern({ history: true, selection: true, repeating: false });
    }, [addPattern]);

    const handleDeleteHoldStart = React.useCallback((e: keyboardjs.KeyEvent) => {
        if (e.shiftKey || e.altKey || e.ctrlKey || e.metaKey) {
            return;
        }
        if (!activePatternId || deleteHoldTimerRef.current !== null) {
            return;
        }
        e.preventDefault();
        e.preventRepeat?.();

        deleteHoldPatternIdRef.current = activePatternId;
        startPatternDeleteHold(activePatternId);

        deleteHoldTimerRef.current = window.setTimeout(() => {
            const patternId = deleteHoldPatternIdRef.current;
            deleteHoldTimerRef.current = null;
            deleteHoldPatternIdRef.current = null;
            stopPatternDeleteHold();
            if (patternId) {
                removePattern(patternId);
            }
        }, PATTERN_DELETE_HOLD_MS);
    }, [activePatternId, removePattern, startPatternDeleteHold, stopPatternDeleteHold]);

    const handleDeleteHoldEnd = React.useCallback(() => {
        clearDeleteHold();
    }, [clearDeleteHold]);

    return (
        <>
            <AppHotkeyTrigger
                keys={KEYS_UNDO}
                onPress={handleUndo}
            />
            <AppHotkeyTrigger
                keys={KEYS_REDO}
                onPress={handleRedo}
            />
            <AppHotkeyTrigger
                keys={KEYS_HOTKEYS_PANEL}
                onPress={toggleHotkeys}
            />
            <AppHotkeyTrigger
                name="projectsPanel"
                keys={KEYS_PROJECTS_PANEL}
                onPress={toggleProjectsPanel}
            />
            {/*<AppHotkeyTrigger*/}
            {/*    buttons={['option + f', 'alt + f']}*/}
            {/*    onPress={toggleFullscreen}*/}
            {/*/>*/}
            <AppHotkeyTrigger
                keys={KEYS_DEMONSTRATION}
                onPress={handleToggleDemonstration}
            />
            <AppHotkeyTrigger
                // buttons={['alt + 5']}
                keys={KEYS_OPTIMIZATION}
                onPress={handleToggleOptimization}
            />
            <AppHotkeyTrigger
                keys={KEYS_DELETE_SELECTION}
                onPress={handleDeleteSelected}
            />
            <AppHotkeyTrigger
                keys={KEYS_CLEAR_SELECTION}
                onPress={handleClearSelection}
            />
            <AppHotkeyTrigger
                keys={KEYS_SELECT_ALL}
                onPress={handleSelectAll}
            />
            <AppHotkeyTrigger
                keys={KEYS_SAVE}
                onPress={handleSave}
            />
            <AppHotkeyTrigger
                keys={KEYS_COPY_PATTERN}
                onPress={handleCopy}
            />
            <AppHotkeyTrigger
                keys={KEYS_SWITCH_PATTERN}
                onPress={handleSwitchToPattern}
            />
            <AppHotkeyTrigger
                keys={KEY_ADD_PATTERN}
                onPress={handleAddPattern}
            />
            <AppHotkeyTrigger
                keys={KEY_DELETE_PATTERN}
                onPress={handleDeleteHoldStart}
                onRelease={handleDeleteHoldEnd}
            />
        </>
    );
};

const keepPatternIds = stableResult(shallowArrayEqual<string>)

const mapStateToProps: MapStateToProps<GlobalHotkeysStateProps, GlobalHotkeysOwnProps, AppState> = state => ({
    activePatternId: state.activePattern.patternId,
    patternIds: keepPatternIds(Object.keys(state.patterns)),
    isSettingMode: state.hotkeys.setting,
    full: state.fullScreen,
    optimization: state.optimization.on,
    isProjectsPanelOpen: state.projects.isPanelOpen,
});

const mapDispatchToProps: MapDispatchToProps<GlobalHotkeysActionProps, GlobalHotkeysOwnProps> = {
    undo,
    redo,
    settingMode,
    setFullScreen,
    toggleDemonstration,
    onOptimization,
    offOptimization,
    load,
    copyToClipboard: copyPatternToClipboard,
    cutPatternSelection: clearSelectionIn,
    addPattern: addPattern,
    updateSelection: updateSelection,
    cutPatternSelectionToClipboard: cutSelectionInToClipboard,
    selectAll,
    save,
    doublePattern,
    setActivePattern,
    removePattern,
    startPatternDeleteHold,
    stopPatternDeleteHold,
    setProjectsPanelOpen,
};

export const GlobalHotkeysTriggers = connect<GlobalHotkeysStateProps,
    GlobalHotkeysActionProps,
    GlobalHotkeysOwnProps,
    AppState>(
        mapStateToProps,
        mapDispatchToProps
    )(GlobalHotkeysComponent);