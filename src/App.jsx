import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import storefrontData from './data/storefrontData.json';
import { useScrollProgress, useScrollReveal } from './hooks/useScrollMotion';
import Topbar from './components/Topbar';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import PerksSection from './components/PerksSection';
import CategoriesSection from './components/CategoriesSection';
import LookbookSection from './components/LookbookSection';
import CatalogSection from './components/CatalogSection';
import OccasionSection from './components/OccasionSection';
import PromoSection from './components/PromoSection';
import SizeGuideSection from './components/SizeGuideSection';
import StyleGallerySection from './components/StyleGallerySection';
import ReviewsFaqSection from './components/ReviewsFaqSection';
import AboutSection from './components/AboutSection';
import NewsletterSection from './components/NewsletterSection';
import Footer from './components/Footer';
import ProductModal from './components/ProductModal';
import WishlistDrawer from './components/WishlistDrawer';

const FAV_STORAGE_KEY = 'littlestu_favs_v1';

export default function App() {
  const { settings, products, slides, reviews, faqs, sizeGuides } = storefrontData;

  const waNumber = settings.whatsapp_number || '6281288107710';
  const shopeeUrl = settings.shopee_url || 'https://id.shp.ee/84ng9Z7B';
  const tiktokUrl = settings.tiktok_url || 'https://www.tiktok.com/@littlestu.kidswear';
  const igUrl = settings.instagram_url || 'https://www.instagram.com/littlestu.id';

  const productMap = useMemo(() => {
    const map = {};
    products.forEach((p) => {
      map[p.slug] = p;
    });
    return map;
  }, [products]);

  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortMode, setSortMode] = useState('default');
  const [favorites, setFavorites] = useState(() => {
    try {
      const raw = localStorage.getItem(FAV_STORAGE_KEY);
      return raw ? new Set(JSON.parse(raw)) : new Set();
    } catch (_) {
      return new Set();
    }
  });
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [modalState, setModalState] = useState({ product: null, size: '', color: '' });
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const toastTimerRef = useRef(null);

  const scrollProgress = useScrollProgress();
  useScrollReveal([activeCategory, searchQuery, sortMode]);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY >= 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showToast = useCallback((message) => {
    clearTimeout(toastTimerRef.current);
    setToastMsg(message);
    requestAnimationFrame(() => setToastVisible(true));
    toastTimerRef.current = setTimeout(() => {
      setToastVisible(false);
      setTimeout(() => setToastMsg(''), 250);
    }, 2200);
  }, []);

  const toggleFavorite = useCallback(
    (slug, name) => {
      setFavorites((prev) => {
        const next = new Set(prev);
        const added = !next.has(slug);
        if (added) next.add(slug);
        else next.delete(slug);

        try {
          localStorage.setItem(FAV_STORAGE_KEY, JSON.stringify([...next]));
        } catch (_) {}

        showToast(added ? `${name || 'Produk'} disimpan ke favorit` : 'Dihapus dari favorit');
        return next;
      });
    },
    [showToast]
  );

  const favoriteProducts = useMemo(
    () => products.filter((p) => favorites.has(p.slug)),
    [products, favorites]
  );

  const selectCategory = useCallback((filter, shouldScroll = false) => {
    setActiveCategory((prev) => (filter === prev && filter !== 'all' ? 'all' : filter || 'all'));
    if (shouldScroll) {
      document.getElementById('new-arrivals')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const filterFromFooter = useCallback((filterKey) => {
    setActiveCategory(filterKey || 'all');
    document.getElementById('new-arrivals')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const resetFilters = useCallback(() => {
    setActiveCategory('all');
    setSearchQuery('');
    setSortMode('default');
  }, []);

  const filteredAndSortedProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = products.filter((p) => {
      const cats = (p.category || '').toLowerCase();
      const searchText = `${p.name} ${p.category_label}`.toLowerCase();
      const title = (p.name || '').toLowerCase();

      let matchesCategory = true;
      if (activeCategory === 'favorites') matchesCategory = favorites.has(p.slug);
      else if (activeCategory && activeCategory !== 'all') matchesCategory = cats.includes(activeCategory);

      const matchesQuery = !query || searchText.includes(query) || title.includes(query) || cats.includes(query);
      return matchesCategory && matchesQuery;
    });

    if (sortMode === 'price-asc') {
      return [...filtered].sort((a, b) => Number(a.price_min || 0) - Number(b.price_min || 0));
    }
    if (sortMode === 'price-desc') {
      return [...filtered].sort((a, b) => Number(b.price_min || 0) - Number(a.price_min || 0));
    }
    if (sortMode === 'name-asc') {
      return [...filtered].sort((a, b) => (a.name || '').localeCompare(b.name || '', 'id'));
    }
    return filtered;
  }, [products, activeCategory, searchQuery, sortMode, favorites]);

  const openProductModal = useCallback((product, opts = {}) => {
    if (!product) return;
    setModalState({
      product,
      size: opts.size || '',
      color: opts.color || '',
    });
  }, []);

  const openProductBySlug = useCallback(
    (slug, opts = {}) => {
      const found = productMap[slug];
      if (found) openProductModal(found, opts);
    },
    [productMap, openProductModal]
  );

  const closeModal = useCallback(() => {
    setModalState({ product: null, size: '', color: '' });
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Langsung ke konten
      </a>

      <Topbar text={settings.topbar_text} shopeeUrl={shopeeUrl} tiktokUrl={tiktokUrl} />

      <Header
        shopeeUrl={shopeeUrl}
        waNumber={waNumber}
        favCount={favorites.size}
        isWishlistOpen={wishlistOpen}
        onOpenWishlist={() => setWishlistOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        matchCount={filteredAndSortedProducts.length}
        scrollProgress={scrollProgress}
      />

      <main id="main-content">
        <HeroSection
          settings={settings}
          productMap={productMap}
          onOpenProductBySlug={openProductBySlug}
        />

        <PerksSection />

        <CategoriesSection
          productsCount={products.length}
          activeCategory={activeCategory}
          onSelectCategory={selectCategory}
        />

        <LookbookSection slides={slides} onOpenProductBySlug={openProductBySlug} />

        <CatalogSection
          products={filteredAndSortedProducts}
          activeCategory={activeCategory}
          onSelectCategory={selectCategory}
          sortMode={sortMode}
          onSortChange={setSortMode}
          favorites={favorites}
          onToggleFav={toggleFavorite}
          onOpenModal={openProductModal}
          onResetFilters={resetFilters}
        />

        <OccasionSection
          productMap={productMap}
          waNumber={waNumber}
          onOpenProduct={openProductModal}
        />

        <PromoSection settings={settings} shopeeUrl={shopeeUrl} tiktokUrl={tiktokUrl} />

        <SizeGuideSection sizeGuides={sizeGuides} waNumber={waNumber} />

        <StyleGallerySection onOpenProductBySlug={openProductBySlug} />

        <ReviewsFaqSection reviews={reviews} faqs={faqs} />

        <AboutSection settings={settings} igUrl={igUrl} tiktokUrl={tiktokUrl} />

        <NewsletterSection />
      </main>

      <Footer
        waNumber={waNumber}
        shopeeUrl={shopeeUrl}
        tiktokUrl={tiktokUrl}
        igUrl={igUrl}
        onFilterFromFooter={filterFromFooter}
      />

      <button
        type="button"
        className={`back-to-top${showBackToTop ? ' is-visible' : ''}`}
        id="backToTop"
        aria-label="Kembali ke atas"
        hidden={!showBackToTop}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 19V5M6 11l6-6 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div className={`toast${toastVisible ? ' is-visible' : ''}`} id="toast" role="status" aria-live="polite" hidden={!toastMsg}>
        {toastMsg}
      </div>

      <WishlistDrawer
        isOpen={wishlistOpen}
        favoriteProducts={favoriteProducts}
        waNumber={waNumber}
        onClose={() => setWishlistOpen(false)}
        onRemoveFav={toggleFavorite}
        onOpenProduct={openProductModal}
      />

      <ProductModal
        product={modalState.product}
        initialSize={modalState.size}
        initialColor={modalState.color}
        productMap={productMap}
        waNumber={waNumber}
        defaultShopeeUrl={shopeeUrl}
        defaultTiktokUrl={tiktokUrl}
        onSelectProduct={openProductModal}
        onClose={closeModal}
      />
    </>
  );
}
