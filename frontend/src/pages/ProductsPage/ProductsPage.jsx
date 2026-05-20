import React, { useEffect, useMemo, useState } from 'react';
import Header from '../../components/Header';
import CategoryFilter from '../../components/CategoryFilter';
import ProductsList from '../../components/ProductsList';
import ProductModal from '../../components/ProductModal';
import { api } from '../../api';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(['vinyl', 'cd', 'cassette', 'book']);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('create');
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    loadAll();
  }, []);

  async function loadAll() {
    try {
      setLoading(true);
      setError(null);
      const [list, cats] = await Promise.all([api.getProducts(), api.getCategories()]);
      setProducts(list);
      setCategories(cats);
    } catch (err) {
      console.error(err);
      setError('Не удалось загрузить данные. Проверьте, что бэкенд запущен на :3000');
    } finally {
      setLoading(false);
    }
  }

  const filtered = useMemo(() => {
    let result = products;
    if (activeCategory !== 'all') {
      result = result.filter((p) => p.category === activeCategory);
    }
    if (search.trim()) {
      const needle = search.trim().toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(needle) ||
          (p.artist && p.artist.toLowerCase().includes(needle))
      );
    }
    return result;
  }, [products, activeCategory, search]);

  const openCreate = () => {
    setModalMode('create');
    setEditingProduct(null);
    setModalOpen(true);
  };

  const openEdit = (product) => {
    setModalMode('edit');
    setEditingProduct(product);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingProduct(null);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Удалить товар?')) return;
    try {
      await api.deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      console.error(err);
      alert('Не удалось удалить товар');
    }
  };

  const handleSubmit = async (payload) => {
    try {
      if (modalMode === 'create') {
        const created = await api.createProduct(payload);
        setProducts((prev) => [created, ...prev]);
      } else {
        const updated = await api.updateProduct(payload.id, payload);
        setProducts((prev) => prev.map((p) => (p.id === payload.id ? updated : p)));
      }
      closeModal();
    } catch (err) {
      console.error(err);
      const details = err?.response?.data?.details;
      alert(
        details && details.length
          ? `Ошибка валидации:\n${details.join('\n')}`
          : 'Не удалось сохранить товар'
      );
    }
  };

  return (
    <div className="page">
      <Header totalCount={products.length} />

      <main className="main">
        <div className="container">
          <section className="hero">
            <h1 className="hero__title">Музыкальный магазин</h1>
            <p className="hero__subtitle">
              Винил, CD, кассеты и книги легендарных музыкантов в одном месте.
            </p>
          </section>

          <div className="toolbar">
            <div className="toolbar__left">
              <input
                className="input toolbar__search"
                placeholder="Поиск по названию или исполнителю..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <CategoryFilter
                value={activeCategory}
                onChange={setActiveCategory}
                categories={categories}
              />
            </div>
            <button type="button" className="btn btn--primary" onClick={openCreate}>
              + Добавить товар
            </button>
          </div>

          {error && <div className="alert alert--error">{error}</div>}

          {loading ? (
            <div className="empty">Загрузка каталога...</div>
          ) : (
            <ProductsList
              products={filtered}
              onEdit={openEdit}
              onDelete={handleDelete}
            />
          )}
        </div>
      </main>

      <footer className="footer">
        <div className="footer__inner">
          © {new Date().getFullYear()} Music Store — учебный проект (Практики 1–5)
        </div>
      </footer>

      <ProductModal
        open={modalOpen}
        mode={modalMode}
        initialProduct={editingProduct}
        onClose={closeModal}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
