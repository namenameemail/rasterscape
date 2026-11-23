export const loadState = () => {
    try {
        const serializedState = localStorage.getItem('state');
        if (serializedState === null) {
            return undefined;
        }
        return JSON.parse(serializedState);
    } catch (err) {
        return undefined;
    }
};

export const saveState = (state: unknown) => {
    try {
        const serializedState = JSON.stringify(state);
        console.log(serializedState);
        localStorage.setItem('state', serializedState);
    } catch (error) {
        console.log(error);
    }
};