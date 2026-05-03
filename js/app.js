import { fetchRandomCat } from './api.js';
import {
  showLoading,
  hideLoading,
  showError,
  hideError,
  updateCatImage,
  setButtonLoading,
  bindGenerateButton,
  bindRetryButton,
  initUI
} from './ui.js';

let generateBtnDisabledState = false;

async function loadRandomCat() {
  setButtonLoading(true);
  showLoading();
  hideError();

  try {
    const imageUrl = await fetchRandomCat();
    await updateCatImage(imageUrl);
    hideLoading();
    setButtonLoading(false);
  } catch (error) {
    console.error('[App] Error loading cat:', error);
    hideLoading();
    setButtonLoading(false);
    showError(error.message || 'Could not fetch a cat. Please check your connection.');
  }
}

async function handleGenerate() {
  if (generateBtnDisabledState) return;
  generateBtnDisabledState = true;
  await loadRandomCat();
  generateBtnDisabledState = false;
}

async function handleRetry() {
  if (generateBtnDisabledState) return;
  generateBtnDisabledState = true;
  await loadRandomCat();
  generateBtnDisabledState = false;
}

function initApp() {
  initUI();
  bindGenerateButton(handleGenerate);
  bindRetryButton(handleRetry);
  loadRandomCat().catch(err => {
    console.warn('Initial load failed:', err);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
