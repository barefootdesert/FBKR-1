import React from 'react';
import ProductCard from './ProductCard';

export default function ProductsList({ products, onEdit, onDelete }) {
  if (!products.length) {
    return (
      <div className="empty">
        Товары не найдены. Попробуйте изменить фильтр или добавить новый.
      </div>
    );
  }
  return (
    <div className="grid">
      {products.map((p) => (
        <ProductCard
          key={p.id}
          product={p}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
