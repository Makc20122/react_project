const getYoutubeId = (url: string) => {
    const match = url?.match(/v=([^&]+)/);
    return match ? match[1] : null;
};

export default getYoutubeId