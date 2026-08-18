// Copy-to-clipboard functionality for code blocks

document.addEventListener('DOMContentLoaded', function() {

  // Add copy buttons to all pre code blocks
  const preBlocks = document.querySelectorAll('pre');
  preBlocks.forEach(function(pre) {
    // Create wrapper
    const wrapper = document.createElement('div');
    wrapper.className = 'code-block-wrapper';

    // Create copy button
    const button = document.createElement('button');
    button.className = 'copy-button';
    button.textContent = 'Copy';
    button.setAttribute('aria-label', 'Copy code to clipboard');

    // Wrap the pre element
    pre.parentNode.insertBefore(wrapper, pre);
    wrapper.appendChild(pre);
    wrapper.appendChild(button);

    // Add click event
    button.addEventListener('click', function() {
      const code = pre.querySelector('code') || pre;
      const text = code.textContent;

      copyToClipboard(text, button);
    });
  });

  // Add click-to-copy functionality for inline code
  const inlineCodes = document.querySelectorAll('code:not(pre code)');
  inlineCodes.forEach(function(code) {
    code.setAttribute('title', 'Click to copy');
    code.style.cursor = 'pointer';

    code.addEventListener('click', function(e) {
      e.preventDefault();
      const text = code.textContent;
      copyToClipboard(text, code);
    });
  });
});

// Copy text to clipboard function
function copyToClipboard(text, element) {
  // Try using the modern Clipboard API first
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(function() {
      showCopySuccess(element);
    }).catch(function(err) {
      // Fallback to older method
      fallbackCopy(text, element);
    });
  } else {
    // Fallback for older browsers
    fallbackCopy(text, element);
  }
}

// Fallback copy method for older browsers
function fallbackCopy(text, element) {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.left = '-999999px';
  textArea.style.top = '-999999px';
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();

  try {
    const successful = document.execCommand('copy');
    if (successful) {
      showCopySuccess(element);
    }
  } catch (err) {
    console.error('Failed to copy text: ', err);
  }

  document.body.removeChild(textArea);
}

// Show visual feedback when copy is successful
function showCopySuccess(element) {
  const originalText = element.textContent;

  if (element.tagName === 'BUTTON') {
    element.textContent = 'Copied!';
    element.classList.add('copied');

    setTimeout(function() {
      element.textContent = originalText;
      element.classList.remove('copied');
    }, 2000);
  } else {
    // For inline code elements
    const originalBg = element.style.background;
    element.style.background = '#d4edda';

    setTimeout(function() {
      element.style.background = originalBg;
    }, 500);
  }
}

// Keyboard accessibility: Allow Enter/Space to trigger copy on inline code
document.addEventListener('keydown', function(e) {
  if ((e.key === 'Enter' || e.key === ' ') &&
      e.target.tagName === 'CODE' &&
      !e.target.closest('pre')) {
    e.preventDefault();
    e.target.click();
  }
});
