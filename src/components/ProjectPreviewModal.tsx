import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Minus,
  Monitor,
  Plus,
  ShoppingBag,
  Smartphone,
  Trash2,
  X,
} from 'lucide-react';
import { type PortfolioProject, type StoreProduct } from '../data/studioData';
import { StudioImage } from './StudioImage';

interface ProjectPreviewModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

interface CartItem {
  product: StoreProduct;
  variant: string;
  quantity: number;
}

export function ProjectPreviewModal({ project, onClose }: ProjectPreviewModalProps) {
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [cart, setCart] = useState<CartItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [addedId, setAddedId] = useState<string | null>(null);

  useEffect(() => {
    if (!project) return;
    setActiveCategory('All');
    setViewport('desktop');
    setBagOpen(false);
    setCart([]);
    const defaults: Record<string, string> = {};
    project.products.forEach((prod) => {
      defaults[prod.id] = prod.variants[0];
    });
    setSelectedVariants(defaults);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [project, onClose]);

  const categories = useMemo(() => {
    if (!project) return ['All'];
    const unique = Array.from(new Set(project.products.map((p) => p.category)));
    return ['All', ...unique];
  }, [project]);

  const visibleProducts = useMemo(() => {
    if (!project) return [];
    if (activeCategory === 'All') return project.products;
    return project.products.filter((p) => p.category === activeCategory);
  }, [project, activeCategory]);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handleAddToBag = (product: StoreProduct) => {
    const chosenVariant = selectedVariants[product.id] || product.variants[0];
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.product.id === product.id && item.variant === chosenVariant,
      );
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id && item.variant === chosenVariant
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { product, variant: chosenVariant, quantity: 1 }];
    });
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1200);
  };

  const updateQuantity = (productId: string, variant: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.variant === variant
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} Interactive Storefront Preview`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#121212] shadow-2xl"
          >
            {/* Modal Top Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-[#090909] px-5 py-3.5 sm:px-6">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-mono text-xs tabular-nums text-[#D6C7B2]">
                  PROJECT {project.index}
                </span>
                <span className="text-sm font-semibold text-[#F5F5F5]">{project.title}</span>
                <span className="text-xs text-[#A0A0A0]" aria-hidden="true">
                  ·
                </span>
                <span className="text-xs text-[#A0A0A0]">
                  {project.conceptLabel} · {project.industry}
                </span>
              </div>

              <div className="flex items-center gap-3">
                {/* Viewport Switcher */}
                <div className="flex items-center rounded-lg border border-white/10 bg-[#121212] p-0.5">
                  <button
                    type="button"
                    onClick={() => setViewport('desktop')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      viewport === 'desktop'
                        ? 'bg-[#F5F5F5] text-[#090909]'
                        : 'text-[#A0A0A0] hover:text-[#F5F5F5]'
                    }`}
                  >
                    <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Desktop</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewport('mobile')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      viewport === 'mobile'
                        ? 'bg-[#F5F5F5] text-[#090909]'
                        : 'text-[#A0A0A0] hover:text-[#F5F5F5]'
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Mobile</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#181818] text-[#F5F5F5] transition-colors hover:border-white/30 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Interactive Storefront Canvas */}
            <div className="flex-1 overflow-y-auto bg-[#0D0D0D] p-4 sm:p-8">
              <div
                className={`mx-auto transition-all duration-200 ${
                  viewport === 'mobile' ? 'max-w-[390px]' : 'max-w-5xl'
                }`}
              >
                <div
                  className={`relative overflow-hidden border border-white/15 shadow-2xl ${
                    viewport === 'mobile' ? 'rounded-[28px]' : 'rounded-xl'
                  }`}
                  style={{ backgroundColor: project.themeBg, color: project.themeText }}
                >
                  {/* Simulated Storefront Navbar */}
                  <div
                    className="flex items-center justify-between border-b px-5 py-4"
                    style={{ borderColor: project.themeBorder }}
                  >
                    <span
                      className={`text-sm font-semibold tracking-[0.2em] uppercase ${
                        project.id === 'atelier' ? 'font-serif text-lg' : ''
                      }`}
                    >
                      {project.title}
                    </span>

                    {viewport === 'desktop' && (
                      <div
                        className="hidden items-center gap-6 text-xs md:flex"
                        style={{ color: project.themeMuted }}
                      >
                        {project.storeNav.map((navItem) => (
                          <span key={navItem}>{navItem}</span>
                        ))}
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => setBagOpen((prev) => !prev)}
                      className="inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium transition-opacity hover:opacity-85 cursor-pointer whitespace-nowrap shrink-0"
                      style={{
                        borderColor: project.themeBorder,
                        backgroundColor: project.themeSurface,
                      }}
                    >
                      <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="tabular-nums">Bag ({totalItems})</span>
                    </button>
                  </div>

                  {/* Interactive Slide-Over Shopping Bag inside Preview */}
                  <AnimatePresence>
                    {bagOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.16 }}
                        className="border-b px-5 py-5"
                        style={{
                          borderColor: project.themeBorder,
                          backgroundColor: project.themeSurface,
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <h4 className="text-xs font-semibold tracking-[0.14em] uppercase">
                            Shopping Bag Preview
                          </h4>
                          <button
                            type="button"
                            onClick={() => setBagOpen(false)}
                            className="text-xs underline underline-offset-4 cursor-pointer"
                            style={{ color: project.themeMuted }}
                          >
                            Close
                          </button>
                        </div>

                        {cart.length === 0 ? (
                          <p
                            className="mt-3 text-xs"
                            style={{ color: project.themeMuted }}
                          >
                            Your bag is currently empty. Add a product below to test the
                            interactive storefront cart experience.
                          </p>
                        ) : (
                          <div className="mt-4 space-y-3">
                            {cart.map((item) => (
                              <div
                                key={`${item.product.id}-${item.variant}`}
                                className="flex items-center justify-between gap-3 border-b pb-3"
                                style={{ borderColor: project.themeBorder }}
                              >
                                <div className="min-w-0">
                                  <p className="truncate text-xs font-medium">
                                    {item.product.name}
                                  </p>
                                  <p
                                    className="text-[11px]"
                                    style={{ color: project.themeMuted }}
                                  >
                                    {item.product.variantLabel}: {item.variant}
                                  </p>
                                </div>
                                <div className="flex items-center gap-2 shrink-0">
                                  <button
                                    type="button"
                                    aria-label="Decrease quantity"
                                    onClick={() =>
                                      updateQuantity(item.product.id, item.variant, -1)
                                    }
                                    className="flex h-6 w-6 items-center justify-center rounded border border-white/15 cursor-pointer"
                                  >
                                    {item.quantity === 1 ? (
                                      <Trash2 className="h-3 w-3" />
                                    ) : (
                                      <Minus className="h-3 w-3" />
                                    )}
                                  </button>
                                  <span className="w-4 text-center text-xs tabular-nums">
                                    {item.quantity}
                                  </span>
                                  <button
                                    type="button"
                                    aria-label="Increase quantity"
                                    onClick={() =>
                                      updateQuantity(item.product.id, item.variant, 1)
                                    }
                                    className="flex h-6 w-6 items-center justify-center rounded border border-white/15 cursor-pointer"
                                  >
                                    <Plus className="h-3 w-3" />
                                  </button>
                                  <span className="ml-2 text-xs font-semibold tabular-nums">
                                    ${item.product.price * item.quantity}
                                  </span>
                                </div>
                              </div>
                            ))}
                            <div className="flex items-center justify-between pt-1">
                              <span className="text-xs" style={{ color: project.themeMuted }}>
                                Concept Checkout Subtotal
                              </span>
                              <span className="text-sm font-semibold tabular-nums">
                                ${subtotal}.00
                              </span>
                            </div>
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Storefront Hero Banner */}
                  <div className="relative aspect-[16/8] w-full overflow-hidden">
                    <StudioImage
                      src={project.heroImage}
                      alt={project.title}
                      fallbackTitle={project.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8">
                      <p
                        className="text-[11px] font-medium tracking-[0.16em] uppercase"
                        style={{ color: project.accentHex }}
                      >
                        {project.industry}
                      </p>
                      <h3
                        className={`mt-1 text-xl font-medium text-white sm:text-3xl ${
                          project.id === 'atelier' ? 'font-serif sm:text-4xl' : ''
                        }`}
                      >
                        {project.storeHeadline}
                      </h3>
                      <p className="mt-1.5 max-w-lg text-xs text-white/80 sm:text-sm">
                        {project.storeSubheadline}
                      </p>
                    </div>
                  </div>

                  {/* Category Filter Bar */}
                  <div
                    className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3.5"
                    style={{ borderColor: project.themeBorder }}
                  >
                    <div className="flex flex-wrap items-center gap-1.5">
                      {categories.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setActiveCategory(cat)}
                          className="rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
                          style={
                            activeCategory === cat
                              ? {
                                  backgroundColor: project.themeText,
                                  color: project.themeBg,
                                }
                              : {
                                  backgroundColor: 'transparent',
                                  color: project.themeMuted,
                                }
                          }
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                    <span className="text-[11px]" style={{ color: project.themeMuted }}>
                      Interactive Concept Storefront
                    </span>
                  </div>

                  {/* Interactive Product Catalog Grid */}
                  <div
                    className={`grid gap-5 p-5 sm:p-6 ${
                      viewport === 'mobile'
                        ? 'grid-cols-1'
                        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                    }`}
                  >
                    {visibleProducts.map((product) => {
                      const activeVariant =
                        selectedVariants[product.id] || product.variants[0];
                      const isAdded = addedId === product.id;

                      return (
                        <div
                          key={product.id}
                          className="flex flex-col justify-between overflow-hidden rounded-xl border"
                          style={{
                            borderColor: project.themeBorder,
                            backgroundColor: project.themeSurface,
                          }}
                        >
                          <div>
                            <div className="aspect-[4/3] w-full overflow-hidden">
                              <StudioImage
                                src={product.image}
                                alt={product.name}
                                fallbackTitle={product.name}
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <div className="p-4">
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <p
                                    className="text-[11px] uppercase tracking-wider"
                                    style={{ color: project.themeMuted }}
                                  >
                                    {product.category}
                                  </p>
                                  <h4 className="mt-1 text-sm font-semibold">
                                    {product.name}
                                  </h4>
                                </div>
                                <span className="text-sm font-semibold tabular-nums">
                                  ${product.price}
                                </span>
                              </div>
                              <p
                                className="mt-1.5 text-xs"
                                style={{ color: project.themeMuted }}
                              >
                                {product.note}
                              </p>

                              {/* Variant Selector */}
                              <div className="mt-4">
                                <span
                                  className="text-[11px]"
                                  style={{ color: project.themeMuted }}
                                >
                                  {product.variantLabel}:
                                </span>
                                <div className="mt-1.5 flex flex-wrap gap-1.5">
                                  {product.variants.map((variant) => (
                                    <button
                                      key={variant}
                                      type="button"
                                      onClick={() =>
                                        setSelectedVariants((prev) => ({
                                          ...prev,
                                          [product.id]: variant,
                                        }))
                                      }
                                      className="rounded border px-2 py-1 text-[11px] transition-colors cursor-pointer"
                                      style={
                                        activeVariant === variant
                                          ? {
                                              borderColor: project.themeText,
                                              backgroundColor: project.themeText,
                                              color: project.themeBg,
                                            }
                                          : {
                                              borderColor: project.themeBorder,
                                              color: project.themeMuted,
                                            }
                                      }
                                    >
                                      {variant}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="px-4 pb-4">
                            <button
                              type="button"
                              onClick={() => handleAddToBag(product)}
                              className="flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg text-xs font-semibold transition-opacity hover:opacity-90 cursor-pointer"
                              style={{
                                backgroundColor: project.themeText,
                                color: project.themeBg,
                              }}
                            >
                              {isAdded ? (
                                <>
                                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Added to Bag</span>
                                </>
                              ) : (
                                <span>Add to Bag — ${product.price}</span>
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 bg-[#090909] px-5 py-4 sm:flex-row sm:items-center sm:px-6">
              <div className="text-xs text-[#A0A0A0]">
                <span className="font-medium text-[#F5F5F5]">Services Delivered:</span>{' '}
                {project.servicesDelivered.join(' · ')}
              </div>
              <Link
                to={`/contact?service=${encodeURIComponent('Online Store Design')}`}
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-lg bg-[#F5F5F5] px-4 py-2 text-xs font-semibold text-[#090909] transition-colors hover:bg-white whitespace-nowrap shrink-0"
              >
                <span>Build a Store Like This</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
