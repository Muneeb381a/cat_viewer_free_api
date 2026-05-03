const catImage = document.getElementById('catImage');
const loadingSpinner = document.getElementById('loadingSpinner');
const errorMessageDiv = document.getElementById('errorMessage');
const errorTextSpan = document.getElementById('errorText');
const generateBtn = document.getElementById('generateBtn');
const retryBtn = document.getElementById('retryBtn');

export function showLoading() {
  loadingSpinner.classList.remove('hidden');
  errorMessageDiv.classList.add('hidden');
  catImage.classList.add('fade-out');
  catImage.classList.remove('fade-in');
}

export function hideLoading() {
  loadingSpinner.classList.add('hidden');
}

export function showError(message = 'Failed to load cat. Click retry.') {
  hideLoading();
  errorTextSpan.textContent = message;
  errorMessageDiv.classList.remove('hidden');
}

export function hideError() {
  errorMessageDiv.classList.add('hidden');
}

export function updateCatImage(imageUrl) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      catImage.src = imageUrl;
      catImage.alt = 'Adorable random cat';
      catImage.classList.remove('fade-out');
      catImage.classList.add('fade-in');
      resolve(true);
    };
    img.onerror = () => {
      catImage.src = imageUrl;
      catImage.classList.remove('fade-out');
      catImage.classList.add('fade-in');
      resolve(false);
    };
    img.src = imageUrl;
  });
}

export function resetImagePlaceholder() {
  catImage.classList.add('fade-out');
  catImage.classList.remove('fade-in');
}

export function setButtonLoading(isLoading) {
  if (isLoading) {
    generateBtn.disabled = true;
    generateBtn.classList.add('opacity-70', 'cursor-wait');
    const span = generateBtn.querySelector('span');
    if (span && !generateBtn.hasAttribute('data-original-text')) {
      generateBtn.setAttribute('data-original-text', span.innerText);
      span.innerText = 'Loading...';
    }
  } else {
    generateBtn.disabled = false;
    generateBtn.classList.remove('opacity-70', 'cursor-wait');
    const span = generateBtn.querySelector('span');
    if (span && generateBtn.hasAttribute('data-original-text')) {
      span.innerText = generateBtn.getAttribute('data-original-text');
      generateBtn.removeAttribute('data-original-text');
    }
  }
}

export function bindGenerateButton(handler) {
  generateBtn.addEventListener('click', handler);
}

export function bindRetryButton(handler) {
  retryBtn.addEventListener('click', handler);
}

export function initUI() {
  hideError();
  showLoading();
  resetImagePlaceholder();
}
