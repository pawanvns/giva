import { useState, useEffect } from 'react';
import { adminAPI, productAPI, BackendProduct, ApiError } from '@/lib/api';
import { useToast } from '@/features/toast';
import { formatCurrency } from '@/lib/currency';
import styles from './AdminProducts.module.css';

interface ProductFormData {
  title: string;
  subtitle: string;
  description: string;
  category: string;
  price: number;
  mrp: number;
  discountPercent: number;
  stock: number;
  slug: string;
  images: string[];
  collections: string[];
  badges: string[];
  options: {
    size: string[];
    finish: string[];
  };
}

export function AdminProducts() {
  const [products, setProducts] = useState<BackendProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [editingProduct, setEditingProduct] = useState<BackendProduct | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState<ProductFormData>({
    title: '',
    subtitle: '',
    description: '',
    category: '',
    price: 0,
    mrp: 0,
    discountPercent: 0,
    stock: 0,
    slug: '',
    images: [],
    collections: [],
    badges: [],
    options: {
      size: [],
      finish: [],
    },
  });
  const { showToast } = useToast();

  useEffect(() => {
    loadProducts();
  }, [page]);

  const loadProducts = async () => {
    setIsLoading(true);
    try {
      // Use admin API to get full product data
      const data = await adminAPI.getAllProducts({ page, limit: 20 });
      setProducts(data.products);
      setTotalPages(data.pages);
    } catch (error) {
      console.error('Error loading products:', error);
      const apiError = error as ApiError;
      showToast(apiError.message || 'Failed to load products', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = async (product: BackendProduct) => {
    try {
      console.log('Editing product:', product);
      let fullProduct = product as any;
      
      // Always try to fetch full product details to ensure we have all fields
      // First try by ID (admin route)
      if (product._id) {
        try {
          console.log('Fetching product by ID:', product._id);
          fullProduct = await adminAPI.getProductById(product._id);
          console.log('Product fetched by ID:', fullProduct);
        } catch (idError) {
          console.error('Error fetching by ID, trying slug:', idError);
          // If ID fetch fails, try slug (public route)
          if (product.slug) {
            try {
              fullProduct = await productAPI.getProductBySlug(product.slug);
              console.log('Product fetched by slug:', fullProduct);
            } catch (slugError) {
              console.error('Error fetching by slug:', slugError);
              // If both fail, use what we have
              console.warn('Using partial product data');
            }
          }
        }
      } else if (product.slug) {
        // If no ID, try slug
        try {
          fullProduct = await productAPI.getProductBySlug(product.slug);
        } catch (slugError) {
          console.error('Error fetching by slug:', slugError);
          // Use what we have
        }
      }
      
      setEditingProduct(fullProduct);
      
      // Populate form with product data
      setFormData({
        title: fullProduct.title || '',
        subtitle: fullProduct.subtitle || '',
        description: fullProduct.description || '',
        category: fullProduct.category || '',
        price: fullProduct.price || 0,
        mrp: fullProduct.mrp || 0,
        discountPercent: fullProduct.discountPercent || 0,
        stock: fullProduct.stock || 0,
        slug: fullProduct.slug || '',
        images: fullProduct.images || [],
        collections: fullProduct.collections || [],
        badges: fullProduct.badges || [],
        options: fullProduct.options || { size: [], finish: [] },
      });
      setIsModalOpen(true);
    } catch (error) {
      console.error('Error in handleEdit:', error);
      const apiError = error as ApiError;
      showToast(apiError.message || 'Failed to load product details', 'error');
    }
  };

  const handleSave = async () => {
    if (!editingProduct) return;

    // Validate required fields
    if (!formData.title || !formData.title.trim()) {
      showToast('Title is required', 'error');
      return;
    }
    if (!formData.slug || !formData.slug.trim()) {
      showToast('Slug is required', 'error');
      return;
    }
    if (!formData.description || !formData.description.trim()) {
      showToast('Description is required', 'error');
      return;
    }
    if (!formData.category || !formData.category.trim()) {
      showToast('Category is required', 'error');
      return;
    }
    if (!formData.price || formData.price <= 0) {
      showToast('Price must be greater than 0', 'error');
      return;
    }
    if (formData.stock < 0) {
      showToast('Stock cannot be negative', 'error');
      return;
    }
    if (!formData.images || formData.images.length === 0) {
      showToast('At least one image is required', 'error');
      return;
    }

    setIsSaving(true);
    try {
      // Clean up the data before sending
      const productData = {
        ...formData,
        title: formData.title.trim(),
        slug: formData.slug.trim(),
        description: formData.description.trim(),
        category: formData.category.trim(),
        subtitle: formData.subtitle?.trim() || '',
        price: Number(formData.price),
        mrp: Number(formData.mrp) || 0,
        discountPercent: Number(formData.discountPercent) || 0,
        stock: Number(formData.stock) || 0,
        images: formData.images.filter(img => img.trim()),
        collections: formData.collections.filter(c => c.trim()),
        badges: formData.badges.filter(b => b.trim()),
      };
      
      await adminAPI.updateProduct(editingProduct._id, productData);
      showToast('Product updated successfully', 'success');
      setIsModalOpen(false);
      setEditingProduct(null);
      loadProducts();
    } catch (error) {
      const apiError = error as ApiError;
      showToast(apiError.message || 'Failed to update product', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (productId: string) => {
    if (!confirm('Are you sure you want to delete this product?')) {
      return;
    }

    try {
      await adminAPI.deleteProduct(productId);
      showToast('Product deleted successfully', 'success');
      loadProducts();
    } catch (error) {
      const apiError = error as ApiError;
      showToast(apiError.message || 'Failed to delete product', 'error');
    }
  };

  const handleAddNew = () => {
    setEditingProduct(null);
    setFormData({
      title: '',
      subtitle: '',
      description: '',
      category: '',
      price: 0,
      mrp: 0,
      discountPercent: 0,
      stock: 0,
      slug: '',
      images: [],
      collections: [],
      badges: [],
      options: {
        size: [],
        finish: [],
      },
    });
    setIsModalOpen(true);
  };

  const handleCreate = async () => {
    // Validate required fields
    if (!formData.title || !formData.title.trim()) {
      showToast('Title is required', 'error');
      return;
    }
    if (!formData.slug || !formData.slug.trim()) {
      showToast('Slug is required', 'error');
      return;
    }
    if (!formData.description || !formData.description.trim()) {
      showToast('Description is required', 'error');
      return;
    }
    if (!formData.category || !formData.category.trim()) {
      showToast('Category is required', 'error');
      return;
    }
    if (!formData.price || formData.price <= 0) {
      showToast('Price must be greater than 0', 'error');
      return;
    }
    if (formData.stock < 0) {
      showToast('Stock cannot be negative', 'error');
      return;
    }
    if (!formData.images || formData.images.length === 0) {
      showToast('At least one image is required', 'error');
      return;
    }

    setIsSaving(true);
    try {
      // Clean up the data before sending
      const productData = {
        ...formData,
        title: formData.title.trim(),
        slug: formData.slug.trim(),
        description: formData.description.trim(),
        category: formData.category.trim(),
        subtitle: formData.subtitle?.trim() || '',
        price: Number(formData.price),
        mrp: Number(formData.mrp) || 0,
        discountPercent: Number(formData.discountPercent) || 0,
        stock: Number(formData.stock) || 0,
        images: formData.images.filter(img => img.trim()),
        collections: formData.collections.filter(c => c.trim()),
        badges: formData.badges.filter(b => b.trim()),
      };
      
      await adminAPI.createProduct(productData);
      showToast('Product created successfully', 'success');
      setIsModalOpen(false);
      loadProducts();
    } catch (error) {
      const apiError = error as ApiError;
      showToast(apiError.message || 'Failed to create product', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading && products.length === 0) {
    return (
      <div className={styles.loading}>
        <p>Loading products...</p>
      </div>
    );
  }

  return (
    <div className={styles.products}>
      <div className={styles.header}>
        <h2>Products</h2>
        <button className={styles.addBtn} onClick={handleAddNew}>
          + Add Product
        </button>
      </div>

      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Image</th>
              <th>Title</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan={5} className={styles.emptyCell}>
                  No products found
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product._id}>
                  <td>
                    {product.images && product.images.length > 0 ? (
                      <img
                        src={product.images[0]}
                        alt={product.title}
                        className={styles.productImage}
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/images/placeholder.svg';
                        }}
                      />
                    ) : (
                      <div className={styles.placeholderImage}>No Image</div>
                    )}
                  </td>
                  <td>
                    <a
                      href={`/product/${product.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.productLink}
                    >
                      {product.title}
                    </a>
                  </td>
                  <td>{formatCurrency(product.price)}</td>
                  <td>
                    <span className={styles.stock}>
                      {(product as any).stock !== undefined ? (product as any).stock : 'N/A'}
                    </span>
                  </td>
                  <td>
                    <div className={styles.actions}>
                      <button
                        onClick={() => handleEdit(product)}
                        className={styles.editBtn}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(product._id)}
                        className={styles.deleteBtn}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className={styles.pagination}>
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className={styles.pageBtn}
          >
            Previous
          </button>
          <span className={styles.pageInfo}>
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className={styles.pageBtn}
          >
            Next
          </button>
        </div>
      )}

      {/* Edit/Create Modal */}
      {isModalOpen && (
        <div className={styles.modalOverlay} onClick={() => setIsModalOpen(false)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3>{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
              <button
                className={styles.closeBtn}
                onClick={() => setIsModalOpen(false)}
              >
                ×
              </button>
            </div>

            <div className={styles.modalBody}>
              <div className={styles.formGrid}>
                <div className={styles.formGroup}>
                  <label>Title *</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Subtitle</label>
                  <input
                    type="text"
                    value={formData.subtitle}
                    onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Slug *</label>
                  <input
                    type="text"
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    required
                    placeholder="product-slug-name"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Category *</label>
                  <input
                    type="text"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    required
                    placeholder="rings, earrings, necklaces"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Price (₹) *</label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    required
                    min="0"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>MRP (₹)</label>
                  <input
                    type="number"
                    value={formData.mrp}
                    onChange={(e) => setFormData({ ...formData, mrp: Number(e.target.value) })}
                    min="0"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Discount %</label>
                  <input
                    type="number"
                    value={formData.discountPercent}
                    onChange={(e) => setFormData({ ...formData, discountPercent: Number(e.target.value) })}
                    min="0"
                    max="100"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Stock *</label>
                  <input
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
                    required
                    min="0"
                  />
                </div>

                <div className={styles.formGroupFull}>
                  <label>Description *</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    required
                    rows={4}
                  />
                </div>

                <div className={styles.formGroupFull}>
                  <label>Images (comma-separated URLs)</label>
                  <input
                    type="text"
                    value={formData.images.join(', ')}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        images: e.target.value.split(',').map((url) => url.trim()).filter(Boolean),
                      })
                    }
                    placeholder="/images/products/product-1.jpg, /images/products/product-2.jpg"
                  />
                </div>

                <div className={styles.formGroupFull}>
                  <label>Collections (comma-separated)</label>
                  <input
                    type="text"
                    value={formData.collections.join(', ')}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        collections: e.target.value.split(',').map((c) => c.trim()).filter(Boolean),
                      })
                    }
                    placeholder="minimal-daily, trending-now"
                  />
                </div>

                <div className={styles.formGroupFull}>
                  <label>Badges (comma-separated: new, bestseller, trending, limited)</label>
                  <input
                    type="text"
                    value={formData.badges.join(', ')}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        badges: e.target.value.split(',').map((b) => b.trim()).filter(Boolean),
                      })
                    }
                    placeholder="bestseller, trending"
                  />
                </div>
              </div>
            </div>

            <div className={styles.modalFooter}>
              <button
                className={styles.cancelBtn}
                onClick={() => setIsModalOpen(false)}
                disabled={isSaving}
              >
                Cancel
              </button>
              <button
                className={styles.saveBtn}
                onClick={editingProduct ? handleSave : handleCreate}
                disabled={isSaving}
              >
                {isSaving ? 'Saving...' : editingProduct ? 'Update Product' : 'Create Product'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

