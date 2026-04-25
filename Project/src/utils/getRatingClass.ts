export const getRatingClass = (rating: number): string => {
    let ratingModifier;
    switch (true) {
        case rating >= 8:
            ratingModifier = "rating-gold";
            break;
        case rating >= 7:
            ratingModifier = "rating-green";
            break;
        case rating >= 6:
            ratingModifier = "rating-grey";
            break;
        default:
            ratingModifier = "rating-red";
            break;
    }
    return `${ratingModifier}`
};