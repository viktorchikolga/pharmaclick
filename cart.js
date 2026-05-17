/* =====================================================
   PharmaClick — логика корзины
   ===================================================== */

const Cart = {

  // Получить корзину
  get() {
    return JSON.parse(localStorage.getItem('pharmaclick_cart') || '[]');
  },

  // Сохранить корзину
  save(cart) {
    localStorage.setItem('pharmaclick_cart', JSON.stringify(cart));
  },

  // Добавить товар
  add(item) {
    const cart = this.get();
    const existing = cart.find(i => i.id === item.id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...item, qty: 1 });
    }
    this.save(cart);
    this.updateBadge();
    showToast(item.name);
  },

  // Удалить товар
  remove(id) {
    const cart = this.get().filter(i => i.id !== id);
    this.save(cart);
    this.updateBadge();
  },

  // Изменить количество
  setQty(id, qty) {
    const cart = this.get();
    const item = cart.find(i => i.id === id);
    if (item) {
      if (qty <= 0) {
        this.remove(id);
        return;
      }
      item.qty = qty;
      this.save(cart);
    }
    this.updateBadge();
  },

  // Очистить корзину
  clear() {
    localStorage.removeItem('pharmaclick_cart');
    this.updateBadge();
  },

  // Общее количество товаров
  totalQty() {
    return this.get().reduce((sum, i) => sum + i.qty, 0);
  },

  // Итоговая сумма
  totalPrice() {
    return this.get().reduce((sum, i) => sum + i.price * i.qty, 0);
  },

  // Обновить бейдж на иконке корзины
  updateBadge() {
    const badge = document.getElementById('cart-badge');
    if (!badge) return;
    const qty = this.totalQty();
    badge.textContent = qty;
    badge.style.display = qty > 0 ? 'flex' : 'none';
  }
};

// Toast уведомление
let toastTimer = null;

function showToast(productName) {
  let toast = document.getElementById('cart-toast');

  // Создаём тост если нет
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'cart-toast';
    toast.className = 'toast';
    toast.innerHTML = `
      <div class="toast-icon">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
          <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/>
        </svg>
      </div>
      <div class="toast-text">
        <span class="toast-title">Товар добавлен в корзину</span>
        <span class="toast-name" id="toast-product-name"></span>
      </div>
    `;
    document.body.appendChild(toast);
  }

  // Обновляем название товара
  document.getElementById('toast-product-name').textContent = productName;

  // Показываем
  clearTimeout(toastTimer);
  toast.classList.add('show');

  // Скрываем через 3 секунды
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

// Обновляем бейдж при загрузке любой страницы
document.addEventListener('DOMContentLoaded', () => Cart.updateBadge());

// ─── КНОПКА НАВЕРХ ───
document.addEventListener('DOMContentLoaded', () => {
  // Создаём кнопку
  const btn = document.createElement('button');
  btn.className = 'btn-top';
  btn.title = 'Наверх';
  btn.innerHTML = `
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="18 15 12 9 6 15"/>
    </svg>`;
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.body.appendChild(btn);

  // Показываем после прокрутки 300px
  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 300);
  });
});
