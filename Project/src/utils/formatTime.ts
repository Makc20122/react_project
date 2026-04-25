export const formatRuntime = (time: number): string => {
    const hours = Math.trunc(time / 60);
    const minutes = time % 60;
    return `${hours} ч ${minutes} мин`;
};
