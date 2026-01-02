/**
 * Extracts YouTube video ID from various URL formats
 * Supports:
 * - https://www.youtube.com/watch?v=VIDEO_ID
 * - https://youtu.be/VIDEO_ID
 * - https://www.youtube.com/embed/VIDEO_ID
 * - https://youtube.com/shorts/VIDEO_ID (YouTube Shorts)
 * - https://m.youtube.com/watch?v=VIDEO_ID
 * - Just the video ID itself
 */
export const extractYouTubeId = (urlOrId) => {
  if (!urlOrId) return null;

  // If it's already just an ID (no special characters), return it
  if (/^[a-zA-Z0-9_-]{11}$/.test(urlOrId)) {
    return urlOrId;
  }

  // Try to extract from various URL formats
  // YouTube video IDs are 11 characters and can contain: A-Z, a-z, 0-9, -, _
  const patterns = [
    /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/, // YouTube Shorts
    /(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/, // Regular URLs
    /(?:youtube\.com\/embed\/|youtube\.com\/v\/)([a-zA-Z0-9_-]{11})/, // Embed URLs
    /^([a-zA-Z0-9_-]{11})$/, // Just the ID
  ];

  for (const pattern of patterns) {
    const match = urlOrId.match(pattern);
    if (match && match[1]) {
      return match[1];
    }
  }

  // If no pattern matches, return null
  return null;
};

