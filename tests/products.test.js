import test from 'node:test';
import assert from 'node:assert/strict';
import {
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

const products = [
  {
    id: 'mouse',
    title: 'Игровая мышка',
    price: 1000,
    discountPercent: 10,
    inStock: true,
    category: 'accessories',
    popular: true,
    short: 'Мышка для игр'
  },
  {
    id: 'router',
    title: 'Wi-Fi роутер',
    price: 6500,
    discountPercent: 0,
    inStock: true,
    category: 'network',
    popular: false,
    isNew: true,
    description: 'Двухдиапазонный домашний маршрутизатор'
  },
  {
    id: 'unavailable',
    title: 'Нет в наличии',
    price: 500,
    discountPercent: 0,
    inStock: false,
    category: 'devices'
  }
];

test('calculates and formats discounted prices, and rejects invalid values', () => {
  assert.equal(getProductDiscountPercent(products[0]), 10);
  assert.equal(getProductFinalPrice(products[0]), 900);
  assert.match(formatPrice(1000), /1\s000\s₽/u);
  assert.throws(() => getProductDiscountPercent({ discountPercent: 101 }), RangeError);
});

test('checks availability and creates a bounded short description', () => {
  assert.equal(isProductAvailable(products[0]), true);
  assert.equal(isProductAvailable(products[2]), false);
  assert.equal(createShortDescription({ short: '  Очень   длинное описание товара  ' }, 15), 'Очень длинное…');
});

test('searches, filters and sorts without mutating the source product list', () => {
  assert.deepEqual(searchProducts(products, 'МЫШКА').map((product) => product.id), ['mouse']);
  assert.deepEqual(filterProducts(products, { minPrice: 800, popularOnly: true }).map((product) => product.id), ['mouse']);

  const sorted = sortProducts(products, 'price-asc');
  assert.deepEqual(sorted.map((product) => product.id), ['unavailable', 'mouse', 'router']);
  assert.equal(products[0].id, 'mouse');
});

test('looks up products and counts cart quantities', () => {
  assert.equal(findProductById(products, 'router').title, 'Wi-Fi роутер');
  assert.equal(findProductById(products, 'missing'), undefined);
  assert.equal(countCartItems([{ id: 'mouse', quantity: 2 }, { id: 'router', quantity: 1 }]), 3);
});

test('calculates cart totals and adds only available products immutably', () => {
  const cart = [{ id: 'mouse', quantity: 2 }, { id: 'unavailable', quantity: 1 }];
  assert.equal(calculateCartTotal(cart, products), 1800);

  const nextCart = addProductToCart(cart, products[0]);
  assert.deepEqual(nextCart, [{ id: 'mouse', quantity: 3 }, { id: 'unavailable', quantity: 1 }]);
  assert.equal(cart[0].quantity, 2);
  assert.equal(addProductToCart(cart, products[2]), cart);
});

test('validates required order fields', () => {
  assert.deepEqual(validateOrderForm({
    name: 'Иван',
    email: 'ivan@example.com',
    phone: '+7 (900) 000-00-00',
    topic: 'product',
    agreement: true
  }), {});

  assert.deepEqual(Object.keys(validateOrderForm({
    name: ' ',
    email: 'bad',
    phone: '123',
    topic: '',
    agreement: false
  })).sort(), ['agreement', 'email', 'name', 'phone', 'topic']);
});
