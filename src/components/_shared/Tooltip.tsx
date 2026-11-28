import * as React from "react";
import '../../styles/tooltip.scss';
import classNames from "classnames";

export interface TooltipProps {
    translate?: any
    children?: React.ReactNode
    message?: string
    secondaryMessage?: string
    offsetY?: number
    offsetX?: number
    getY?(x: number, y: number): number
    getX?(x: number, y: number): number
    component?: React.ComponentType<Record<string, unknown>>
    componentProps?: Record<string, unknown>
    className?: string
}

export const Tooltip: React.FC<TooltipProps> = ({secondaryMessage, getX, getY, className, children, message, offsetY = 10, offsetX = 0, component: Component, componentProps}) => {
    const tooltip = React.useRef<HTMLDivElement>(null);

    const listener = React.useCallback((e: MouseEvent) => {
        if (!tooltip.current) return;

        const x = e.clientX,
            y = e.clientY;
        tooltip.current.style.top = (getY ? getY(x, y) : (y + offsetY)) + 'px';
        tooltip.current.style.left = (getX ? getX(x, y) : (x + offsetX)) + 'px';
    }, [getX, getY, offsetX, offsetY]);

    React.useEffect(() => {
        return () => {
            window.removeEventListener('mousemove', listener);
        }
    }, [listener]);

    const enter = React.useCallback(() => {
        window.addEventListener('mousemove', listener);

        if (!tooltip.current) return;
        tooltip.current.style.display = 'flex';
    }, [listener]);
    const leave = React.useCallback(() => {
        window.removeEventListener('mousemove', listener);

        if (!tooltip.current) return;
        tooltip.current.style.display = 'none';
    }, [listener]);

    return (
        <div
            className={classNames('tooltip-wrapper')}
            onMouseEnter={enter}
            onMouseLeave={leave}>
            {children}
            <div
                className={classNames('tooltip', className)}
                ref={tooltip}>{Component
                ? <Component {...componentProps}/>
                : (<>
                    <div><span>{message}</span></div>
                    {secondaryMessage && <div className={'small-text-help subheader-help'}>{secondaryMessage}</div>}
                </>)
                }</div>
        </div>
    );
};