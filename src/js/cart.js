// cart.js — simple cart counter
document.addEventListener('DOMContentLoaded', () => {
  let cartCount = 0;
  const cartCountEl = document.querySelector('.nav__cart-count');

  document.querySelectorAll('.btn-add-to-cart, [data-add-to-cart]').forEach((btn) => {
    btn.addEventListener('click', () => {
      cartCount++;
      if (cartCountEl) {
        cartCountEl.textContent = cartCount;
        cartCountEl.setAttribute(
          'aria-label',
          `Cart: ${cartCount} item${cartCount !== 1 ? 's' : ''}`
        );
      }
    });
  });
});

export default {};
