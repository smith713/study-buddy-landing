/** Study Buddy on the App Store. */
export const APP_STORE_URL = "https://apps.apple.com/app/id6827951459";

/** Builds a URL for a file in /public that works under the GitHub Pages base path. */
export const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export const image = (name) => asset(`images/${name}`);
