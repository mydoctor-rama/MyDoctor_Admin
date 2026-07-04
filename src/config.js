const env = process.env.REACT_APP_ENV;

export const config = {
    frontEndBaseUrl:
        env === "prod"
            ? process.env.REACT_APP_FRONTEND_URL
            : process.env.REACT_APP_DEV_FRONTEND_URL,
    backEndBaseUrl: (
        env === "prod"
            ? process.env.REACT_APP_SERVER_URL
            : process.env.REACT_APP_DEV_SERVER_URL
    ).replace(/\/api\/?$/, "/"),

    placeHolderImage: "uploads/placeholder/placeholder.jpg",
};
