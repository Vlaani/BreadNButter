
document.addEventListener('DOMContentLoaded', async () => {
  const mount = document.getElementById('site-header');
  if (!mount) return;

  try {
    const res = await fetch('components/header.html');

    if (!res.ok) {
      throw new Error(`Ошибка загрузки header.html: ${res.status}`);
    }

    mount.outerHTML = await res.text();

    // Обновляем сумму и количество товаров после появления шапки.
    function updateHeaderCart() {
      const cart = JSON.parse(localStorage.getItem('bb_cart') || '{}');
      const products = window.PRODUCTS || [];

      const total = Object.entries(cart).reduce((sum, [id, quantity]) => {
        const product = products.find(item => item.id === id);
        return sum + (product ? product.price * quantity : 0);
      }, 0);

      const count = Object.values(cart).reduce(
        (sum, quantity) => sum + quantity,
        0
      );

      document.querySelectorAll('[data-cart-total]').forEach(element => {
        element.textContent =
          new Intl.NumberFormat('ru-RU').format(total) + ' ₽';
      });

      document.querySelectorAll('[data-cart-count]').forEach(element => {
        element.textContent = count;
      });
    }

    updateHeaderCart();

    // Сообщаем остальным скриптам, что шапка уже добавлена.
    document.dispatchEvent(new CustomEvent('header:mounted'));

    // Обновляем сумму при изменении корзины в другой вкладке.
    window.addEventListener('storage', event => {
      if (event.key === 'bb_cart') updateHeaderCart();
    });

    document.querySelectorAll('[data-not-ready]').forEach(element => {
      element.addEventListener('click', event => {
        event.preventDefault();
        window.showToast?.('Пока не реализовано');
      });
    });

    document.querySelector('.menu-toggle')?.addEventListener('click', () => {
      document.querySelector('.main-nav')?.classList.toggle('nav-open');
    });

  } catch (error) {
    console.error('Не удалось загрузить шапку', error);
  }
});
