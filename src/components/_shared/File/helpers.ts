export const readImageFile = (file?: File): Promise<HTMLImageElement> => {
    return new Promise((resolve, reject) => {
        if (!file) {
            reject();
            return
        }
        const reader = new FileReader();
        reader.onload = (event) => {
            const result = event.target?.result
            if (typeof result !== 'string') {
                reject();
                return
            }
            const img = new Image();
            img.onload = () => {
                resolve(img);
            };
            img.onerror = reject;
            img.src = result;
        };
        reader.readAsDataURL(file);
    });
};