import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  PRODUCTS,
  REVIEWS,
  addProductToCart,
  calculateCartTotal,
  countCartItems,
  createShortDescription,
  filterProducts,
  findProductById,
  formatPrice,
  getProductDiscountPercent,
  getProductFinalPrice,
  isProductAvailable,
  searchProducts,
  sortProducts,
  validateOrderForm
} from '../js/products.js';

const categoryOptions = [
  ['accessories', 'Аксессуары'],
  ['components', 'Комплектующие'],
  ['network', 'Сетевое оборудование'],
  ['devices', 'Устройства'],
  ['storage', 'Накопители']
];

function readCart() {
  try {
    const stored = JSON.parse(localStorage.getItem('shop-cart') || '[]');
    if (!Array.isArray(stored)) throw new TypeError('Ожидался список товаров.');
    return stored.filter((item) => {
      const product = item && findProductById(PRODUCTS, item.id);
      return product && isProductAvailable(product) &&
        Number.isInteger(item.quantity) && item.quantity > 0;
    });
  } catch (error) {
    console.warn('Не удалось загрузить корзину:', error);
    return [];
  }
}

function Header({ page, cartCount, theme, onCartOpen, onThemeToggle }) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="site-header__logo" href="index.html">
          <img src="image/technoshop-logo.svg" alt="" width="40" height="40" />
          <span>TechnoShop</span>
        </a>
        <nav className="site-nav" aria-label="Основная навигация">
          <ul className="site-nav__list">
            <li className="site-nav__item">
              <a className={`site-nav__link${page === 'home' ? ' site-nav__link--active' : ''}`} href="index.html">Главная</a>
            </li>
            <li className="site-nav__item">
              <a className={`site-nav__link${page === 'catalog' ? ' site-nav__link--active' : ''}`} href="catalog.html">Каталог</a>
            </li>
            <li className="site-nav__item">
              <a className={`site-nav__link${page === 'contacts' ? ' site-nav__link--active' : ''}`} href="contacts.html">Контакты</a>
            </li>
            <li className="site-nav__item">
              <a className="site-nav__link" href="index.html#popular">Популярные товары</a>
            </li>
          </ul>
        </nav>
        <div className="site-header__tools">
          <button className="button button--secondary" type="button" onClick={onCartOpen}>
            Корзина <span>{cartCount}</span>
          </button>
          <button
            className="theme-toggle"
            type="button"
            onClick={onThemeToggle}
            aria-label={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
            aria-pressed={theme === 'dark'}
          >
            <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <a className="site-footer__brand" href="index.html">
          <img src="image/technoshop-logo.svg" alt="" width="32" height="32" />
          <span>TechnoShop</span>
        </a>
        <nav className="site-footer__nav" aria-label="Навигация в подвале">
          <a href="index.html">Главная</a>
          <a href="catalog.html">Каталог</a>
          <a href="contacts.html">Контакты</a>
          <a href="index.html#popular">Популярные товары</a>
        </nav>
        <div className="site-footer__details">
          <p>&copy; 2026 TechnoShop. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}

function Breadcrumbs({ items }) {
  return (
    <nav className="breadcrumbs" aria-label="Хлебные крошки">
      {items.map((item, index) => (
        item.href
          ? <a className="breadcrumbs__link" href={item.href} key={item.label}>{item.label}</a>
          : <span className="breadcrumbs__current" key={`${item.label}-${index}`}>{item.label}</span>
      ))}
    </nav>
  );
}

function ProductPicture({ product, imageClass, sizes, loading = 'lazy' }) {
  return (
    <picture className="responsive-picture">
      <source
        media="(max-width: 760px)"
        type="image/jpeg"
        srcSet={product.imageSrcset}
        sizes={sizes.mobile}
      />
      <img
        className={imageClass}
        src={product.image}
        srcSet={product.imageSrcset}
        sizes={sizes.default}
        alt={product.title}
        loading={loading}
        decoding="async"
      />
    </picture>
  );
}

function ProductCard({ product, onAdd, onOrder }) {
  const discount = getProductDiscountPercent(product);
  const available = isProductAvailable(product);

  return (
    <article className={`product-card${product.popular ? ' product-card--featured' : ''}${discount > 0 ? ' product-card--discount' : ''}`}>
      <ProductPicture
        product={product}
        imageClass="product-card__image"
        sizes={{
          mobile: '(max-width: 480px) calc(100vw - 56px), calc(50vw - 48px)',
          default: '(max-width: 480px) calc(100vw - 56px), (max-width: 760px) calc(50vw - 48px), (max-width: 1100px) 30vw, 250px'
        }}
      />
      <h3 className="product-card__title">{product.title}</h3>
      <p className="product-card__description">{createShortDescription(product)}</p>
      <a className="product-card__link" href={`product.html?id=${encodeURIComponent(product.id)}`}>Подробнее</a>
      {discount > 0 ? (
        <p className="product-card__price">
          <s className="product-card__price-old">{formatPrice(product.price)}</s>
          <span className="product-card__price-current">{formatPrice(getProductFinalPrice(product))}</span>
          <span className="product-card__discount">{discount}% скидка</span>
        </p>
      ) : (
        <p className="product-card__price">{formatPrice(getProductFinalPrice(product))}</p>
      )}
      {!available && <p className="product-card__availability">Нет в наличии</p>}
      <button className="button button--primary product-card__button" type="button" disabled={!available} onClick={() => onAdd(product)}>
        В корзину
      </button>
      <button className="button button--secondary product-card__order-button" type="button" disabled={!available} onClick={() => onOrder(product)}>
        Заказать
      </button>
    </article>
  );
}

function HomePage({ onAdd, onOrder, onRequest }) {
  const popularProducts = filterProducts(PRODUCTS, { popularOnly: true });

  return (
    <main>
      <section className="hero">
        <h1>Совершай покупки и получай призы!</h1>
        <p>Техника и аксессуары для работы, учёбы и отдыха.</p>
        <a className="button button--primary" href="catalog.html">Перейти в каталог</a>
      </section>

      <section className="section" id="advantages">
        <h2>Преимущества покупки в TechnoShop</h2>
        <ul>
          <li>Подбор техники для дома, учёбы и работы.</li>
          <li>Понятные характеристики и помощь с выбором.</li>
          <li>Удобная корзина и оформление заявки онлайн.</li>
        </ul>
      </section>

      <section className="section" id="popular">
        <h2>Популярные товары</h2>
        <div className="products-grid">
          {popularProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAdd={onAdd} onOrder={onOrder} />
          ))}
        </div>
      </section>

      <section className="section" id="student-info">
        <h2>Информация для студентов</h2>
        <p>TechnoShop — учебный проект интернет-магазина, созданный в рамках дисциплины «Фронтенд и бэкенд разработка».</p>
      </section>

      <section className="section" id="contacts">
        <h2>Остались вопросы?</h2>
        <p>Оставьте заявку, и мы поможем с выбором товара.</p>
        <button className="button button--primary" type="button" onClick={onRequest}>Оставить заявку</button>
      </section>

      <section className="faq" aria-labelledby="faq-title">
        <h2 className="faq__title" id="faq-title">FAQ</h2>
        <div className="faq__list">
          <details className="faq__item">
            <summary className="faq__question">Как оформить заказ?</summary>
            <div className="faq__answer"><p>Добавьте товар в корзину или нажмите «Заказать», заполните форму заявки — менеджер свяжется с вами.</p></div>
          </details>
          <details className="faq__item">
            <summary className="faq__question">Сколько стоит доставка?</summary>
            <div className="faq__answer"><p>Доставка по городу стоит 300 руб. Заказы от 5000 руб. доставляются бесплатно.</p></div>
          </details>
          <details className="faq__item">
            <summary className="faq__question">Можно ли вернуть товар?</summary>
            <div className="faq__answer"><p>Товар можно вернуть в течение 14 дней при сохранении товарного вида и упаковки.</p></div>
          </details>
          <details className="faq__item">
            <summary className="faq__question">Как связаться с поддержкой?</summary>
            <div className="faq__answer"><p><a href="contacts.html">Контактная информация магазина</a>.</p></div>
          </details>
        </div>
      </section>
    </main>
  );
}

function CatalogPage({ onAdd, onOrder }) {
  const [query, setQuery] = useState(new URLSearchParams(window.location.search).get('q') || '');
  const [filters, setFilters] = useState({
    category: '',
    minPrice: '',
    maxPrice: '',
    popularOnly: false,
    newOnly: false
  });
  const [sortBy, setSortBy] = useState('default');

  const filteredProducts = useMemo(() => {
    const minPrice = filters.minPrice === '' ? null : Number(filters.minPrice);
    const maxPrice = filters.maxPrice === '' ? null : Number(filters.maxPrice);
    const matching = searchProducts(PRODUCTS, query);
    return sortProducts(filterProducts(matching, {
      category: filters.category,
      minPrice,
      maxPrice,
      popularOnly: filters.popularOnly,
      newOnly: filters.newOnly
    }), sortBy);
  }, [filters, query, sortBy]);

  const invalidRange = filters.minPrice !== '' && filters.maxPrice !== '' &&
    Number(filters.minPrice) > Number(filters.maxPrice);

  function changeFilter(event) {
    const { name, value, checked, type } = event.target;
    setFilters((current) => Object.assign({}, current, {
      [name]: type === 'checkbox' ? checked : value
    }));
  }

  function resetFilters() {
    setFilters({ category: '', minPrice: '', maxPrice: '', popularOnly: false, newOnly: false });
    setQuery('');
    setSortBy('default');
    window.history.replaceState({}, '', 'catalog.html');
  }

  return (
    <main>
      <Breadcrumbs items={[{ label: 'Главная', href: 'index.html' }, { label: 'Каталог' }]} />
      <section className="catalog-layout">
        <aside className="catalog-filters">
          <h2>Фильтры</h2>
          <form className="filters-form" onSubmit={(event) => event.preventDefault()} onReset={(event) => { event.preventDefault(); resetFilters(); }}>
            <div className="filter-field">
              <label htmlFor="catalog-search">Поиск</label>
              <input id="catalog-search" name="q" type="search" placeholder="Название или описание" value={query} onChange={(event) => setQuery(event.target.value)} />
            </div>
            <div className="filter-field">
              <label htmlFor="filter-category">Категория</label>
              <select id="filter-category" name="category" value={filters.category} onChange={changeFilter}>
                <option value="">Все категории</option>
                {categoryOptions.map(([value, label]) => <option value={value} key={value}>{label}</option>)}
              </select>
            </div>
            <fieldset>
              <legend>Цена</legend>
              <label htmlFor="price-from">От</label>
              <input id="price-from" name="minPrice" type="number" min="0" placeholder="0" value={filters.minPrice} onChange={changeFilter} />
              <label htmlFor="price-to">До</label>
              <input id="price-to" name="maxPrice" type="number" min="0" placeholder="5000" value={filters.maxPrice} onChange={changeFilter} />
            </fieldset>
            <label className="filter-check"><input name="popularOnly" type="checkbox" checked={filters.popularOnly} onChange={changeFilter} /> Популярные</label>
            <label className="filter-check"><input name="newOnly" type="checkbox" checked={filters.newOnly} onChange={changeFilter} /> Новинки</label>
            <div className="filter-field">
              <label htmlFor="filter-sort">Сортировка</label>
              <select id="filter-sort" value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
                <option value="default">По умолчанию</option>
                <option value="price-asc">Сначала дешевле</option>
                <option value="price-desc">Сначала дороже</option>
                <option value="title">По названию</option>
              </select>
            </div>
            <button className="button button--secondary" type="reset">Сбросить</button>
          </form>
        </aside>
        <section className="catalog-products" aria-labelledby="catalog-title">
          <h2 id="catalog-title">Каталог товаров</h2>
          <p role="status" aria-live="polite">
            {invalidRange
              ? 'Минимальная цена не может быть больше максимальной.'
              : `Найдено товаров: ${filteredProducts.length}`}
          </p>
          {filteredProducts.length ? (
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} onAdd={onAdd} onOrder={onOrder} />
              ))}
            </div>
          ) : (
            <p className="catalog-empty">По заданным условиям товары не найдены.</p>
          )}
        </section>
      </section>
    </main>
  );
}

function OrderDialog({ request, onClose, onSubmitted }) {
  const dialogRef = useRef(null);
  const formRef = useRef(null);
  const [errors, setErrors] = useState({});
  const [topic, setTopic] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    setTopic(request?.topic || '');
    if (request && !dialog.open) dialog.showModal();
    if (!request && dialog.open) dialog.close();
  }, [request]);

  function handleClose() {
    formRef.current?.reset();
    setErrors({});
    setTopic('');
    onClose();
  }

  function submitOrder(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const values = Object.fromEntries(formData.entries());
    values.agreement = formData.has('agreement');
    const nextErrors = validateOrderForm(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      event.currentTarget.querySelector(`[name="${Object.keys(nextErrors)[0]}"]`)?.focus();
      return;
    }

    event.currentTarget.reset();
    setErrors({});
    dialogRef.current.close();
    onSubmitted(request);
  }

  function errorProps(name) {
    return errors[name] ? { 'aria-invalid': 'true', 'aria-describedby': `${name}-error` } : {};
  }

  return (
    <dialog className="order-dialog" ref={dialogRef} aria-labelledby="order-dialog-title" onClose={handleClose}>
      <h2 className="order-dialog__title" id="order-dialog-title">
        {request?.title ? `Заявка: ${request.title}` : 'Оформление заявки'}
      </h2>
      <form className="order-form" ref={formRef} onSubmit={submitOrder} noValidate>
        <input name="selectedProduct" type="hidden" value={request?.product || ''} readOnly />
        <div className="order-form__field">
          <label className="order-form__label" htmlFor="order-name">Имя</label>
          <input className="order-form__input" id="order-name" name="name" type="text" placeholder="Введите ваше имя" minLength="2" autoComplete="given-name" required {...errorProps('name')} />
          {errors.name && <small className="form-error" id="name-error">{errors.name}</small>}
        </div>
        <div className="order-form__field">
          <label className="order-form__label" htmlFor="order-email">E-mail</label>
          <input className="order-form__input" id="order-email" name="email" type="email" placeholder="example@mail.ru" autoComplete="email" required {...errorProps('email')} />
          {errors.email && <small className="form-error" id="email-error">{errors.email}</small>}
        </div>
        <div className="order-form__field">
          <label className="order-form__label" htmlFor="order-phone">Телефон</label>
          <input className="order-form__input" id="order-phone" name="phone" type="tel" inputMode="tel" placeholder="+7 (900) 000-00-00" required {...errorProps('phone')} />
          <small className="order-form__hint">Формат: +7 (900) 000-00-00</small>
          {errors.phone && <small className="form-error" id="phone-error">{errors.phone}</small>}
        </div>
        <div className="order-form__field">
          <label className="order-form__label" htmlFor="order-date">Дата связи</label>
          <input className="order-form__input" id="order-date" name="date" type="date" />
        </div>
        <div className="order-form__field">
          <label className="order-form__label" htmlFor="order-topic">Тема заявки</label>
          <select className="order-form__select" id="order-topic" name="topic" value={topic} onChange={(event) => setTopic(event.target.value)} required {...errorProps('topic')}>
            <option value="">Выберите тему</option>
            <option value="product">Заказ товара</option>
            <option value="consultation">Консультация</option>
            <option value="delivery">Доставка</option>
          </select>
          {errors.topic && <small className="form-error" id="topic-error">{errors.topic}</small>}
        </div>
        <div className="order-form__field">
          <label className="order-form__label" htmlFor="order-comment">Комментарий</label>
          <textarea className="order-form__textarea" id="order-comment" name="comment" rows="4" placeholder="Укажите дополнительную информацию" />
        </div>
        <div className="order-form__field order-form__field--checkbox">
          <label className="order-form__label" htmlFor="order-agreement">
            <input className="order-form__checkbox" id="order-agreement" name="agreement" type="checkbox" required {...errorProps('agreement')} />
            Я согласен на обработку данных
          </label>
          {errors.agreement && <small className="form-error" id="agreement-error">{errors.agreement}</small>}
        </div>
        <div className="order-form__actions">
          <button className="button button--secondary" type="button" onClick={() => dialogRef.current.close()}>Закрыть</button>
          <button className="button button--primary" type="submit">Отправить заявку</button>
        </div>
      </form>
    </dialog>
  );
}

function CartDialog({ open, cart, onClose, onChange, onCheckout }) {
  const dialogRef = useRef(null);
  const total = calculateCartTotal(cart, PRODUCTS);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  function changeQuantity(id, amount) {
    onChange((current) => current
      .map((item) => item.id === id ? Object.assign({}, item, { quantity: item.quantity + amount }) : item)
      .filter((item) => item.quantity > 0));
  }

  return (
    <dialog className="cart-dialog" ref={dialogRef} aria-labelledby="cart-title" onClose={onClose}>
      <h2 id="cart-title">Корзина</h2>
      {cart.length === 0 ? (
        <p className="cart-empty">Корзина пока пуста.</p>
      ) : (
        <>
          <ul className="cart-list">
            {cart.map((item) => {
              const product = findProductById(PRODUCTS, item.id);
              if (!product) return null;
              return (
                <li className="cart-item" key={item.id}>
                  <strong>{product.title}</strong>
                  <span>{formatPrice(getProductFinalPrice(product) * item.quantity)}</span>
                  <div className="cart-item__controls">
                    <button className="button button--secondary" type="button" aria-label={`Уменьшить количество: ${product.title}`} onClick={() => changeQuantity(item.id, -1)}>−</button>
                    <span aria-live="polite">{item.quantity}</span>
                    <button className="button button--secondary" type="button" aria-label={`Увеличить количество: ${product.title}`} onClick={() => changeQuantity(item.id, 1)}>+</button>
                    <button className="button button--secondary" type="button" aria-label={`Удалить товар: ${product.title}`} onClick={() => onChange((current) => current.filter((entry) => entry.id !== item.id))}>Удалить</button>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="cart-total">Итого: {formatPrice(total)}</p>
        </>
      )}
      <div className="cart-actions">
        <button className="button button--secondary" type="button" onClick={() => dialogRef.current.close()}>Продолжить покупки</button>
        <button className="button button--primary" type="button" disabled={cart.length === 0} onClick={() => onCheckout(cart)}>
          Оформить заказ
        </button>
      </div>
    </dialog>
  );
}

function ProductPage({ onAdd, onOrder }) {
  const requestedId = new URLSearchParams(window.location.search).get('id');
  const legacyIds = { 'Enthernet-кабель': 'ethernet-cable', 'flash-drive 64 gb': 'flash-drive-64gb' };
  const product = findProductById(PRODUCTS, legacyIds[requestedId] || requestedId);
  const [savedReviews, setSavedReviews] = useState(() => loadReviews(product?.id));
  const [reviewMessage, setReviewMessage] = useState('');
  const [reviewErrors, setReviewErrors] = useState({});

  useEffect(() => {
    document.title = product ? `${product.title} — TechnoShop` : 'Товар не найден — TechnoShop';
  }, [product]);

  if (!product) {
    return (
      <main>
        <Breadcrumbs items={[{ label: 'Главная', href: 'index.html' }, { label: 'Каталог', href: 'catalog.html' }, { label: 'Товар не найден' }]} />
        <section className="section">
          <h1>Товар не найден</h1>
          <p>Возможно, ссылка устарела или товар удалён.</p>
          <a className="button button--primary" href="catalog.html">Перейти в каталог</a>
        </section>
      </main>
    );
  }

  const reviews = [...savedReviews, ...(REVIEWS[product.id] || [])]
    .filter((review) => Number.isInteger(review.rating) && review.rating >= 1 && review.rating <= 5);
  const related = PRODUCTS.filter((item) => item.id !== product.id);
  const discount = getProductDiscountPercent(product);
  const available = isProductAvailable(product);

  function submitReview(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const review = {
      author: String(data.get('author') || '').trim(),
      rating: Number(data.get('rating')),
      date: new Date().toLocaleDateString('ru-RU'),
      text: String(data.get('text') || '').trim()
    };
    const errors = {};
    if (review.author.length < 2) errors.author = 'Имя должно содержать не менее 2 символов.';
    if (!Number.isInteger(review.rating) || review.rating < 1 || review.rating > 5) errors.rating = 'Выберите оценку.';
    if (review.text.length < 10) errors.text = 'Отзыв должен содержать не менее 10 символов.';
    setReviewErrors(errors);
    if (Object.keys(errors).length) return;

    const nextReviews = [review, ...savedReviews];
    let message = 'Спасибо! Ваш отзыв добавлен.';
    try {
      localStorage.setItem(`shop-reviews:${product.id}`, JSON.stringify(nextReviews));
    } catch (error) {
      console.warn('Не удалось сохранить отзыв:', error);
      message = 'Отзыв показан, но браузер не смог его сохранить.';
    }
    setSavedReviews(nextReviews);
    setReviewMessage(message);
    form.reset();
  }

  const average = reviews.length
    ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1)
    : null;

  return (
    <main>
      <Breadcrumbs items={[
        { label: 'Главная', href: 'index.html' },
        { label: 'Каталог', href: 'catalog.html' },
        { label: product.title }
      ]} />
      <article className="product-page">
        <ProductPicture
          product={product}
          imageClass="product-page__image"
          loading="eager"
          sizes={{
            mobile: 'calc(100vw - 32px)',
            default: '(max-width: 760px) calc(100vw - 32px), (max-width: 1100px) 45vw, 550px'
          }}
        />
        <div className="product-page__info">
          <h1 className="product-page__title">{product.title}</h1>
          <p className="product-page__price">
            {discount > 0
              ? `Цена со скидкой: ${formatPrice(getProductFinalPrice(product))} (вместо ${formatPrice(product.price)}; скидка ${discount}%)`
              : `Цена: ${formatPrice(getProductFinalPrice(product))}`}
          </p>
          <p className="product-page__description">{product.description}</p>
          {!available && <p className="product-page__availability">Нет в наличии</p>}
          <button className="button button--secondary product-page__order" type="button" disabled={!available} onClick={() => onOrder(product)}>Заказать</button>
          <button className="button button--primary product-page__cart" type="button" disabled={!available} onClick={() => onAdd(product)}>В корзину</button>
        </div>
        <section className="product-page__specs">
          <h2>Характеристики</h2>
          <dl className="specs-table">
            {Object.entries(product.specs || {}).map(([label, value]) => (
              <div className="specs-table__row" key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </article>

      <section className="section reviews" aria-labelledby="reviews-title">
        <h2 id="reviews-title">Отзывы</h2>
        <p className="reviews__summary" aria-live="polite">
          {average ? `Средняя оценка: ${average} из 5 (${reviews.length} отзывов)` : 'Отзывов пока нет. Станьте первым!'}
        </p>
        {reviews.length > 0 && (
          <ul className="reviews__list">
            {reviews.map((review, index) => (
              <li className="review" key={`${review.date}-${review.author}-${index}`}>
                <div className="review__header">
                  <strong className="review__author">{review.author}</strong>
                  <span className="review__stars" aria-label={`Оценка: ${review.rating} из 5`}>
                    {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                  </span>
                  <span className="review__date">{review.date}</span>
                </div>
                <p className="review__text">{review.text}</p>
              </li>
            ))}
          </ul>
        )}
        <form className="review-form" onSubmit={submitReview} onInput={() => setReviewErrors({})} noValidate>
          <h3 className="review-form__title">Оставить отзыв</h3>
          <div className="order-form__field">
            <label className="order-form__label" htmlFor="review-name">Имя</label>
            <input className="order-form__input" id="review-name" name="author" type="text" minLength="2" maxLength="40" autoComplete="given-name" required aria-invalid={Boolean(reviewErrors.author)} />
            {reviewErrors.author && <small className="form-error">{reviewErrors.author}</small>}
          </div>
          <div className="order-form__field">
            <label className="order-form__label" htmlFor="review-rating">Оценка</label>
            <select className="order-form__select" id="review-rating" name="rating" defaultValue="" required aria-invalid={Boolean(reviewErrors.rating)}>
              <option value="">Выберите оценку</option>
              <option value="5">5 — отлично</option>
              <option value="4">4 — хорошо</option>
              <option value="3">3 — нормально</option>
              <option value="2">2 — плохо</option>
              <option value="1">1 — ужасно</option>
            </select>
            {reviewErrors.rating && <small className="form-error">{reviewErrors.rating}</small>}
          </div>
          <div className="order-form__field">
            <label className="order-form__label" htmlFor="review-text">Отзыв</label>
            <textarea className="order-form__textarea" id="review-text" name="text" rows="4" minLength="10" maxLength="1000" required aria-invalid={Boolean(reviewErrors.text)} />
            {reviewErrors.text && <small className="form-error">{reviewErrors.text}</small>}
          </div>
          <button className="button button--primary" type="submit">Отправить отзыв</button>
          {reviewMessage && <p className="review-message" role="status">{reviewMessage}</p>}
        </form>
      </section>

      <section className="section" aria-labelledby="related-title">
        <h2 id="related-title">Другие товары</h2>
        <ul className="related-list">
          {related.map((item) => (
            <li key={item.id}>
              <a href={`product.html?id=${encodeURIComponent(item.id)}`}>
                {item.title} — {formatPrice(getProductFinalPrice(item))}
                {!isProductAvailable(item) && ' — нет в наличии'}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

function loadReviews(productId) {
  if (!productId) return [];
  try {
    const stored = JSON.parse(localStorage.getItem(`shop-reviews:${productId}`) || '[]');
    return Array.isArray(stored) ? stored : [];
  } catch (error) {
    console.warn('Не удалось загрузить отзывы:', error);
    return [];
  }
}

function ContactsPage() {
  return (
    <main>
      <Breadcrumbs items={[{ label: 'Главная', href: 'index.html' }, { label: 'Контакты' }]} />
      <section className="section">
        <h1>Контакты</h1>
        <p>Здесь размещается контактная информация учебного интернет-магазина.</p>
        <ul>
          <li>Телефон: +7 (988) 333-18-88</li>
          <li>E-mail: <a href="mailto:info@technoshop.ru">info@technoshop.ru</a></li>
          <li>Адрес: г. Москва, Вернадского 78</li>
        </ul>
      </section>
      <section className="section" id="feedback">
        <h2>Обратная связь</h2>
        <p>Для отправки заявки используйте форму в модальном окне на главной странице.</p>
        <a className="button button--primary" href="index.html#contacts">Перейти к форме</a>
      </section>
    </main>
  );
}

function Consultant() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([
    { sender: 'assistant', text: 'Здравствуйте! Чем могу помочь?' }
  ]);
  const toggleRef = useRef(null);

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  function answerFor(text) {
    if (/достав|курьер|привез/i.test(text)) {
      return { text: 'Доставка по городу стоит 300 руб. Заказы от 5000 руб. доставляются бесплатно. Дату и время менеджер согласует после подтверждения заказа.' };
    }
    if (/возврат|верн/i.test(text)) {
      return { text: 'Товар можно вернуть в течение 14 дней при сохранении товарного вида и упаковки.', linkText: 'Открыть вопросы и ответы', href: 'index.html#faq-title' };
    }
    if (/подоб|выбрать|выбор|характеристик|каталог|товар/i.test(text)) {
      return { text: 'В каталоге можно найти товары по названию, категории и цене, а на странице товара посмотреть характеристики и отзывы.', linkText: 'Перейти в каталог', href: 'catalog.html' };
    }
    if (/контакт|связ|оператор|менеджер|человек/i.test(text)) {
      return { text: 'Связаться с магазином можно по телефону или электронной почте на странице контактов.', linkText: 'Контакты магазина', href: 'contacts.html' };
    }
    return { text: 'Пока я отвечаю на вопросы о доставке, возврате и выборе товаров. Для других вопросов обратитесь к контактам магазина.', linkText: 'Контакты магазина', href: 'contacts.html' };
  }

  function sendMessage(event) {
    event.preventDefault();
    const trimmed = question.trim();
    if (!trimmed) return;
    const response = answerFor(trimmed);
    setMessages((current) => current.concat(
      { sender: 'user', text: trimmed },
      { sender: 'assistant', ...response }
    ));
    setQuestion('');
  }

  return (
    <div className="consultant">
      <button
        className="consultant__toggle"
        type="button"
        ref={toggleRef}
        aria-expanded={open}
        aria-controls="consultant-panel"
        aria-label={open ? 'Закрыть онлайн-консультанта' : 'Открыть онлайн-консультанта'}
        onClick={() => setOpen((value) => !value)}
      >
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
          <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 4a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <section className="consultant__panel" id="consultant-panel" aria-label="Онлайн-консультант TechnoShop">
          <div className="consultant__header">
            <h2 className="consultant__title">Консультант TechnoShop</h2>
            <button className="consultant__close" type="button" aria-label="Закрыть консультанта" onClick={() => { setOpen(false); toggleRef.current?.focus(); }}>×</button>
          </div>
          <p className="consultant__notice">Я виртуальный помощник: подскажу о доставке, возврате и выборе товара. Сообщения не отправляются оператору.</p>
          <div className="consultant__messages" role="log" aria-live="polite" aria-relevant="additions">
            {messages.map((message, index) => (
              <p className={`consultant__message consultant__message--${message.sender}`} key={`${index}-${message.text}`}>
                {message.text}
                {message.linkText && <><br /><a href={message.href}>{message.linkText}</a></>}
              </p>
            ))}
          </div>
          <form className="consultant__form" onSubmit={sendMessage}>
            <input className="consultant__input" type="text" name="question" maxLength="500" placeholder="Напишите вопрос" aria-label="Ваш вопрос консультанту" required value={question} onChange={(event) => setQuestion(event.target.value)} />
            <button className="consultant__send" type="submit">Отправить</button>
          </form>
        </section>
      )}
    </div>
  );
}

function ScrollTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 400);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      className={`scroll-top${visible ? ' is-visible' : ''}`}
      type="button"
      aria-label="Наверх"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      ↑
    </button>
  );
}

export default function App() {
  const page = window.location.pathname.endsWith('/catalog.html')
    ? 'catalog'
    : window.location.pathname.endsWith('/product.html')
      ? 'product'
      : window.location.pathname.endsWith('/contacts.html')
        ? 'contacts'
        : 'home';
  const [theme, setTheme] = useState(document.documentElement.dataset.theme || 'light');
  const [cart, setCart] = useState(readCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [orderRequest, setOrderRequest] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');
  const successTimer = useRef(null);
  const cartCount = countCartItems(cart);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('shop-theme', theme);
    } catch (error) {
      console.warn('Не удалось сохранить тему:', error);
    }
  }, [theme]);

  useEffect(() => {
    function syncTheme(event) {
      if (event.key !== 'shop-theme' && event.key !== null) return;
      setTheme(event.newValue === 'dark' ? 'dark' : 'light');
    }
    window.addEventListener('storage', syncTheme);
    return () => window.removeEventListener('storage', syncTheme);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('shop-cart', JSON.stringify(cart));
    } catch (error) {
      console.error('Не удалось сохранить корзину:', error);
    }
  }, [cart]);

  useEffect(() => () => window.clearTimeout(successTimer.current), []);

  function notifySuccess(message) {
    setSuccessMessage(message);
    window.clearTimeout(successTimer.current);
    successTimer.current = window.setTimeout(() => setSuccessMessage(''), 4000);
  }

  function orderProduct(product) {
    setOrderRequest({ title: product.title, product: product.title, topic: 'product' });
  }

  function checkout(cartItems) {
    const orderDescription = cartItems.map((item) => {
      const product = findProductById(PRODUCTS, item.id);
      return product ? `${product.title} × ${item.quantity}` : '';
    }).filter(Boolean).join(', ');
    setCartOpen(false);
    setOrderRequest({ title: 'Оформление заказа', product: orderDescription, topic: 'product', fromCart: true });
  }

  function submitOrder(request) {
    setOrderRequest(null);
    if (request?.fromCart) setCart([]);
    notifySuccess('Форма успешно отправлена!');
  }

  let content;
  if (page === 'catalog') {
    content = <CatalogPage onAdd={(product) => setCart((current) => addProductToCart(current, product))} onOrder={orderProduct} />;
  } else if (page === 'product') {
    content = <ProductPage onAdd={(product) => setCart((current) => addProductToCart(current, product))} onOrder={orderProduct} />;
  } else if (page === 'contacts') {
    content = <ContactsPage />;
  } else {
    content = (
      <HomePage
        onAdd={(product) => setCart((current) => addProductToCart(current, product))}
        onOrder={orderProduct}
        onRequest={() => setOrderRequest({ title: '', product: '', topic: 'consultation' })}
      />
    );
  }

  return (
    <>
      <Header
        page={page}
        cartCount={cartCount}
        theme={theme}
        onCartOpen={() => setCartOpen(true)}
        onThemeToggle={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')}
      />
      {content}
      <Footer />
      <CartDialog
        open={cartOpen}
        cart={cart}
        onClose={() => setCartOpen(false)}
        onChange={setCart}
        onCheckout={checkout}
      />
      <OrderDialog
        request={orderRequest}
        onClose={() => setOrderRequest(null)}
        onSubmitted={submitOrder}
      />
      {successMessage && <p className="success-message" role="status">{successMessage}</p>}
      <Consultant />
      <ScrollTop />
    </>
  );
}
