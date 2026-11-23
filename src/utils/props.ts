export const whyDidYouRender = (
    props: Record<string, unknown>,
    prevProps: Record<string, unknown>,
    label: string,
) => {
    console.log(label, Object.keys(props).reduce((res, key) => ({
        ...res,
        [key]: prevProps[key] !== props[key]
    }), {} as Record<string, boolean>));
};
