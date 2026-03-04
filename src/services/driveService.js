// src/services/driveService.js

const API_KEY = import.meta.env.VITE_GOOGLE_DRIVE_API_KEY;

/**
 * Fetches files/folders from a specific Google Drive folder ID.
 * @param {string} folderId - The ID of the Google Drive folder.
 * @param {string} mimeTypeQuery - An optional query string to filter by mimeType (e.g. "mimeType = 'application/vnd.google-apps.folder'")
 * @returns {Promise<Array>} - An array of file objects.
 */
async function getDriveFiles(folderId, mimeTypeQuery = '') {
    if (!API_KEY) {
        console.error("Missing VITE_GOOGLE_DRIVE_API_KEY in environment variables.");
        return [];
    }

    const query = `'${folderId}' in parents and trashed = false ${mimeTypeQuery ? `and ${mimeTypeQuery}` : ''}`;
    const url = `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(query)}&key=${API_KEY}&fields=files(id,name,mimeType,thumbnailLink,webContentLink,hasThumbnail)&orderBy=name`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Google Drive API error: ${response.status} ${response.statusText}`);
        }
        const data = await response.json();
        return data.files || [];
    } catch (error) {
        console.error("Failed to fetch from Google Drive:", error);
        return [];
    }
}

/**
 * Gets all subfolders within a parent folder.
 * @param {string} parentFolderId 
 */
export async function getSubfolders(parentFolderId) {
    return await getDriveFiles(parentFolderId, "mimeType = 'application/vnd.google-apps.folder'");
}

/**
 * Gets all images within a specific folder.
 * @param {string} folderId 
 */
export async function getImagesInFolder(folderId) {
    return await getDriveFiles(folderId, "mimeType contains 'image/'");
}

/**
 * Specifically parses a Google Drive file object to get an optimzied image URL.
 * Falls back to webContentLink if a thumbnail isn't available.
 * @param {Object} file - Google Drive file object 
 * @param {number} size - Optional size parameter for thumbnails
 */
export function getImageUrl(file, size = 1000) {
    if (file.hasThumbnail && file.thumbnailLink) {
        // Replace the default size parameter (s220) with our requested size
        return file.thumbnailLink.replace(/=s\d+/, `=s${size}`);
    }
    return file.webContentLink; // Fallback to raw download link
}
