import React, { useEffect, useState } from 'react';

const EMPTY = {
  name: '',
  artist: '',
  category: 'vinyl',
  description: '',
  price: '',
  stock: '',
  year: '',
  rating: '',
  image: ''
};

const CATEGORIES = [
  { value: 'vinyl', label: 'Винил' },
  { value: 'cd', label: 'CD' },
  { value: 'cassette', label: 'Кассета' },
  { value: 'book', label: 'Книга' }
];

export default function ProductModal({ open, mode, initialProduct, onClose, onSubmit }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState([]);

  useEffect(() => {
    if (!open) return;
    if (initialProduct) {
      setForm({
        name: initialProduct.name ?? '',
        artist: initialProduct.artist ?? '',
        category: initialProduct.category ?? 'vinyl',
        description: initialProduct.description ?? '',
        price: initialProduct.price != null ? String(initialProduct.price) : '',
        stock: initialProduct.stock != null ? String(initialProduct.stock) : '',
        year: initialProduct.year != null ? String(initialProduct.year) : '',
        rating: initialProduct.rating != null ? String(initialProduct.rating) : '',
        image: initialProduct.image ?? ''
      });
    } else {
      setForm(EMPTY);
    }
    setErrors([]);
  }, [open, initialProduct]);

  if (!open) return null;

  const title = mode === 'edit' ? 'Редактирование товара' : 'Новый товар';

  const handleChange = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = [];
    if (!form.name.trim()) errs.push('Укажите название');
    if (!CATEGORIES.find((c) => c.value === form.category)) errs.push('Выберите категорию');
    const price = Number(form.price);
    if (!Number.isFinite(price) || price < 0) errs.push('Цена должна быть неотрицательным числом');
    const stock = Number(form.stock);
    if (!Number.isInteger(stock) || stock < 0) errs.push('Количество должно быть целым неотрицательным');
    if (errs.length) {
      setErrors(errs);
      return;
    }
    onSubmit({
      id: initialProduct?.id,
      name: form.name.trim(),
      artist: form.artist.trim(),
      category: form.category,
      description: form.description.trim(),
      price,
      stock,
      year: form.year ? Number(form.year) : null,
      rating: form.rating ? Number(form.rating) : 0,
      image: form.image.trim()
    });
  };

  return (
    <div className="backdrop" onMouseDown={onClose}>
      <div
        className="modal"
        onMouseDown={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <div className="modal__header">
          <div className="modal__title">{title}</div>
          <button className="iconBtn" onClick={onClose} aria-label="Закрыть">
            ✕
          </button>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          {errors.length > 0 && (
            <ul className="form__errors">
              {errors.map((er) => (
                <li key={er}>{er}</li>
              ))}
            </ul>
          )}

          <label className="label">
            Название*
            <input
              className="input"
              value={form.name}
              onChange={handleChange('name')}
              placeholder="Pink Floyd — The Dark Side of the Moon"
              autoFocus
            />
          </label>

          <label className="label">
            Исполнитель / автор
            <input
              className="input"
              value={form.artist}
              onChange={handleChange('artist')}
              placeholder="Pink Floyd"
            />
          </label>

          <label className="label">
            Категория*
            <select
              className="input"
              value={form.category}
              onChange={handleChange('category')}
            >
              {CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </label>

          <label className="label">
            Описание
            <textarea
              className="input input--area"
              rows={3}
              value={form.description}
              onChange={handleChange('description')}
              placeholder="Краткое описание товара"
            />
          </label>

          <div className="form__row">
            <label className="label">
              Цена, ₽*
              <input
                className="input"
                inputMode="numeric"
                value={form.price}
                onChange={handleChange('price')}
                placeholder="2990"
              />
            </label>
            <label className="label">
              На складе*
              <input
                className="input"
                inputMode="numeric"
                value={form.stock}
                onChange={handleChange('stock')}
                placeholder="10"
              />
            </label>
          </div>

          <div className="form__row">
            <label className="label">
              Год
              <input
                className="input"
                inputMode="numeric"
                value={form.year}
                onChange={handleChange('year')}
                placeholder="1973"
              />
            </label>
            <label className="label">
              Рейтинг
              <input
                className="input"
                inputMode="decimal"
                value={form.rating}
                onChange={handleChange('rating')}
                placeholder="4.9"
              />
            </label>
          </div>

          <label className="label">
            URL обложки
            <input
              className="input"
              value={form.image}
              onChange={handleChange('image')}
              placeholder="https://..."
            />
          </label>

          <div className="modal__footer">
            <button type="button" className="btn" onClick={onClose}>
              Отмена
            </button>
            <button type="submit" className="btn btn--primary">
              {mode === 'edit' ? 'Сохранить' : 'Создать'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
