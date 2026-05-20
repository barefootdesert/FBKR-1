import React from 'react';

export default function Header({ totalCount }) {
  return (
    <header className="header">
      <div className="header__inner">
        <div className="brand">
          <span className="brand__logo">♪</span>
          <span className="brand__name">Music Store</span>
        </div>
        <div className="header__meta">
          <span className="header__count">Товаров в каталоге: {totalCount}</span>
          <a
            className="header__docs"
            href="http://localhost:3000/api-docs"
            target="_blank"
            rel="noreferrer"
          >
            API Docs
          </a>
        </div>
      </div>
    </header>
  );
}
