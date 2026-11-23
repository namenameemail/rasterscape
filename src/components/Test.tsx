import * as React from "react";
import {connect, MapDispatchToProps, MapStateToProps} from "react-redux";
import {AppState} from "../store";

export interface TestStateProps {
}

export interface TestActionProps {
}

export interface TestOwnProps {

}

export interface TestProps extends TestStateProps, TestActionProps, TestOwnProps {

}

const TestComponent: React.FC<TestProps> = () => {
    return (
        <></>
    );
};

const mapStateToProps: MapStateToProps<TestStateProps, TestOwnProps, AppState> = _state => ({});

const mapDispatchToProps: MapDispatchToProps<TestActionProps, TestOwnProps> = {};

export const Test = connect<TestStateProps, TestActionProps, TestOwnProps, AppState>(
    mapStateToProps,
    mapDispatchToProps
)(TestComponent);