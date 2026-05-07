/**
 * VARIANT IMAGE AUTOMATOR — LiquidShop
 * Headless script that hooks into the theme's NATIVE product gallery
 * and filters the existing images based on the variant's Alt Text.
 */

(function () {
  'use strict';

  // Find the configuration injected by the Liquid section
  const configElement = document.querySelector('[data-via-config]');
  if (!configElement) return;

  const config = JSON.parse(configElement.textContent);
  const optionIndex = parseInt(config.optionIndex, 10) || 0;
  const productUrl = config.productUrl;

  let productData = null;
  let allPossibleValues = [];

  // ---- Fetch Product Data ----
  if (productUrl) {
    fetch(productUrl)
      .then(res => res.json())
      .then(data => {
        productData = data;

        // Extract all possible values for the target option (e.g., ["Black", "Red", "Blue"])
        allPossibleValues = [...new Set(data.variants.map(v => {
          const opt = v.options[optionIndex];
          return opt ? opt.toLowerCase().trim() : null;
        }).filter(Boolean))];

        updateFromUrl(); // Check on initial load
      })
      .catch(err => console.error('[LiquidShop] Error fetching product data:', err));
  }

  // ---- Robust Variant Change Detection ----
  const originalPushState = history.pushState;
  const originalReplaceState = history.replaceState;

  history.pushState = function () {
    originalPushState.apply(this, arguments);
    updateFromUrl();
  };

  history.replaceState = function () {
    originalReplaceState.apply(this, arguments);
    updateFromUrl();
  };

  window.addEventListener('popstate', updateFromUrl);

  document.body.addEventListener('change', (e) => {
    const target = e.target;
    if (target.matches('input[type="radio"], select, input[name="id"]')) {
      setTimeout(updateFromState, 50);
    }
  });

  document.addEventListener('variant:change', (e) => {
    const variant = e.detail?.variant;
    if (variant && variant.options) {
      const filterValue = variant.options[optionIndex];
      if (filterValue) filterImages(filterValue);
    }
  });

  // ---- Update Logic ----
  function updateFromUrl() {
    if (!productData) return;
    const urlParams = new URLSearchParams(window.location.search);
    const variantId = urlParams.get('variant');
    if (variantId) {
      applyVariantById(variantId);
    } else {
      updateFromState();
    }
  }

  function updateFromState() {
    if (!productData) return;
    const idInput = document.querySelector('form[action^="/cart/add"] input[name="id"], input[name="id"][form]');
    if (idInput && idInput.value) {
      applyVariantById(idInput.value);
    }
  }

  function applyVariantById(variantId) {
    if (!productData) return;
    const variant = productData.variants.find(v => v.id.toString() === variantId.toString());
    if (variant && variant.options) {
      const filterValue = variant.options[optionIndex];
      if (filterValue) filterImages(filterValue);
    }
  }

  // ---- Filtering Native Gallery Elements ----
  function filterImages(selectedValue) {
    if (!selectedValue || !productData) return;
    const valLower = selectedValue.toLowerCase().trim();

    // Find all images on the page
    const allImages = document.querySelectorAll('img');

    allImages.forEach(img => {
      const alt = (img.alt || '').toLowerCase().trim();

      // Ignore empty alts immediately
      if (!alt) return;

      // Check if this image's alt contains ANY of the known variant options
      // This ensures we only filter actual product gallery images, ignoring logos/banners
      let isVariantImage = false;

      for (const possibleVal of allPossibleValues) {
        if (alt.includes(possibleVal)) {
          isVariantImage = true;
          break;
        }
      }

      if (isVariantImage) {
        // Does the alt match the CURRENTLY selected value?
        const matchesCurrent = alt.includes(valLower);

        // Find the closest wrapper to hide (to avoid leaving empty spaces in sliders)
        const wrapper = img.closest(
          'li, .product__media-item, .media-gallery__item, .swiper-slide, .slick-slide, .product-single__media, .gallery__item, .carousel__item'
        ) || img;

        if (matchesCurrent) {
          wrapper.style.display = ''; // Show
        } else {
          wrapper.style.display = 'none'; // Hide
        }
      }
    });

    // Dispatch a resize event. Many slider libraries (like Slick or Swiper) 
    // need this to recalculate their layout when items are hidden/shown.
    window.dispatchEvent(new Event('resize'));
  }

})();
