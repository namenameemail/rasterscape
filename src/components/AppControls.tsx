import {connect, MapDispatchToProps, MapStateToProps} from "react-redux";
import {withTranslation, WithTranslation} from 'react-i18next';
import {AppState} from "../store";
import {Button} from "./_shared/buttons/simple/Button";
import {reverseFullScreen} from "../store/fullscreen";
import classNames from "classnames";
import {setLanguage} from "../store/language";
import {activateTutorial} from "../store/tutorial";
import '../styles/tutorial.scss';
import {Hotkeys} from './Hotkeys';
import {ProjectsControl} from './Projects/ProjectsControl';

export interface AppControlsStateProps {
    isFull: boolean
    language: string
    helpOn: boolean
}

export interface AppControlsActionProps {
    reverseFullScreen(): void

    setLanguage(language: string): void

    activateTutorial(): void
}

export interface AppControlsOwnProps {

}

export interface AppControlsProps extends AppControlsStateProps, AppControlsActionProps, AppControlsOwnProps, WithTranslation {

}

const languages = ['en', 'ru'];

const AppControlsComponent = ({
    setLanguage,
    language,
    i18n,
    t,
    reverseFullScreen,
    isFull,
}: AppControlsProps) => {
    const handleLanguage = () => {
        const newLang = languages[(languages.indexOf(language) + 1) % languages.length];
        setLanguage(newLang);
        i18n.changeLanguage(newLang);
    };

    return (
        <div className='app-controls'>
            <ProjectsControl/>
            <Hotkeys/>
            <Button
                className="app-control-button"
                onClick={handleLanguage}>{t('lang.'+language)}</Button>
            <Button
                className={classNames("app-control-button", "full-button", {
                    ["full-button-off"]: isFull
                })}
                onClick={reverseFullScreen}>
                <div className="tl"></div>
                <div className="br"></div>
            </Button>
        </div>
    );
};

const mapStateToProps: MapStateToProps<AppControlsStateProps, AppControlsOwnProps, AppState> = state => ({
    isFull: state.fullScreen,
    language: state.language,
    helpOn: state.tutorial.on,
});

const mapDispatchToProps: MapDispatchToProps<AppControlsActionProps, AppControlsOwnProps> = {
    reverseFullScreen,
    setLanguage,
    activateTutorial
};

export const AppControls = connect<AppControlsStateProps, AppControlsActionProps, AppControlsOwnProps, AppState>(
    mapStateToProps,
    mapDispatchToProps
)(withTranslation('common')(AppControlsComponent));
