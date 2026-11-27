import * as React from "react";

interface PatternErrorBoundaryProps {
    children?: React.ReactNode
}

interface PatternErrorBoundaryState {
    error?: Error
}

export class PatternErrorBoundary extends React.Component<PatternErrorBoundaryProps, PatternErrorBoundaryState> {
    state: PatternErrorBoundaryState = {};

    componentDidCatch(error: Error, _errorInfo: React.ErrorInfo) {
        this.setState({error});
    }

    render() {
        if (this.state.error) return 'error';
        return this.props.children;
    }
}
