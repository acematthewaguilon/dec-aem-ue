/* /blocks/teaser/teaser.js */

const BACKGROUND_COLORS = ['red', 'blue', 'green'];

/**
* Adds a zoom effect to image using event listeners.
*
* When the CTA button is hovered over, the image zooms in.
*
* @param {HTMLElement} block represents the block's' DOM tree
*/
function addEventListeners(block) {
  const button = block.querySelector('.button');
  const image = block.querySelector('.image');

  if (!button || !image) return;

  button.addEventListener('mouseenter', () => image.classList.add('zoom'));
  button.addEventListener('mouseleave', () => image.classList.remove('zoom'));
  button.addEventListener('focus', () => image.classList.add('zoom'));
  button.addEventListener('blur', () => image.classList.remove('zoom'));
}

/**
 * Entry point to block's JavaScript.
 * Must be exported as default and accept a block's DOM element.
 * This function is called by the project's style.js, and passed the block's element.
 *
 * @param {HTMLElement} block represents the block's' DOM element/tree
 */
export default function decorate(block) {
  const content = block.querySelector(':scope > div:last-child');
  const picture = block.querySelector('picture');
  const image = block.querySelector('img');
  const title = block.querySelector('h1, h2, h3, h4, h5, h6');

  if (content) content.classList.add('content');
  if (title) title.classList.add('title');
  if (image) image.classList.add('image');

  // Process each paragraph and mark it as text or terms-and-conditions
  block.querySelectorAll('p').forEach((p) => {
    if (p.textContent.trim().startsWith('Terms and conditions:')) {
      p.classList.add('terms-and-conditions');
    }
  });

  if (block.classList.contains('side-by-side')) {
    block.querySelector(':scope > div:first-child')?.classList.add('image-wrapper');
  } else {
    picture?.classList.add('image-wrapper');
  }

  const backgroundColor = BACKGROUND_COLORS.find((color) => block.classList.contains(color));
  if (backgroundColor && content) content.classList.add(backgroundColor);

  addEventListeners(block);
}
