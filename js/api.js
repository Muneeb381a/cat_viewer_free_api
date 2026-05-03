const API_BASE_URL = 'https://api.freeapi.app/api/v1/public/cats/cat/random';

export async function fetchRandomCat() {
  try {
    const response = await fetch(API_BASE_URL);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();

    let imageUrl = null;

    if (result?.data) {
      imageUrl = result.data.url || result.data.image || null;
    }

    if (!imageUrl && result?.url) imageUrl = result.url;
    if (!imageUrl && result?.image) imageUrl = result.image;

    if (!imageUrl) {
      throw new Error('Invalid API response: no image URL found');
    }

    return imageUrl;
  } catch (error) {
    console.error('[API] Failed to fetch random cat:', error);
    throw new Error(error.message || 'Unable to fetch cat image. Please try again later.');
  }
}
