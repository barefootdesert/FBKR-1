import React from 'react';

const CATEGORY_LABELS = {
  vinyl: 'Винил',
  cd: 'CD',
  cassette: 'Кассета',
  book: 'Книга'
};

function formatPrice(value) {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0
  }).format(value);
}

export default function ProductCard({ product, onEdit, onDelete }) {
  const stockClass =
    product.stock === 0
      ? 'card__stock card__stock--out'
      : product.stock < 5
      ? 'card__stock card__stock--low'
      : 'card__stock';

  return (
    <article className="card">
      <div className="card__cover">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        ) : (
          <div className="card__cover-placeholder">♪</div>
        )}
        <span className={`card__badge card__badge--${product.category}`}>
          {CATEGORY_LABELS[product.category] || product.category}
        </span>
      </div>

      <div className="card__body">
        <div className="card__title" title={product.name}>
          {product.name}
        </div>
        {product.artist && (
          <div className="card__artist">{product.artist}</div>
        )}
        {product.description && (
          <p className="card__desc">{product.description}</p>
        )}

        <div className="card__meta">
          {product.year && <span className="card__year">{product.year}</span>}
          {product.rating > 0 && (
            <span className="card__rating">★ {product.rating.toFixed(1)}</span>
          )}
          <span className={stockClass}>
            {product.stock === 0 ? 'Нет в наличии' : `В наличии: ${product.stock}`}
          </span>
        </div>

        <div className="card__footer">
          <div className="card__price">{formatPrice(product.price)}</div>
          <div className="card__actions">
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => onEdit(product)}
            >
              Изменить
            </button>
            <button
              type="button"
              className="btn btn--danger"
              onClick={() => onDelete(product.id)}
            >
              Удалить
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
