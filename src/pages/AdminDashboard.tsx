import React, { useEffect, useState } from "react";
import { productService, orderService, userService } from "../services/api";
import { Product, Order, User } from "../types";
import { toast } from "react-toastify";
import {
  Sparkles,
  Package,
  Users,
  ShoppingBag,
  DollarSign,
  PlusCircle,
  Edit,
  Trash2,
  Clock,
  Eye,
  Check,
  X,
  FilePlus,
  TrendingUp,
} from "lucide-react";

export const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"overview" | "products" | "orders" | "users">("overview");

  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  // Forms states
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productForm, setProductForm] = useState({
    title: "",
    description: "",
    category: "Electronics",
    image: "",
    price: "",
    stock: "",
    rating: "4.5",
  });

  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const [prodsData, ordersData, usersData] = await Promise.all([
        productService.getProducts(),
        orderService.getAllOrders(),
        userService.getAllUsers(),
      ]);
      setProducts(prodsData);
      setOrders(ordersData);
      setUsers(usersData);
    } catch (err) {
      console.error("Dashboard failed to retrieve statistics", err);
      toast.error("Failed to load dashboard data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  // Compute metrics
  const totalProducts = products.length;
  const totalUsers = users.length;
  const totalOrders = orders.length;
  const totalRevenue = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((acc, o) => acc + o.totalPrice, 0);

  // Product CRUD
  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setProductForm({
      title: "",
      description: "",
      category: "Electronics",
      image: "",
      price: "",
      stock: "",
      rating: "4.5",
    });
    setProductModalOpen(true);
  };

  const handleOpenEditModal = (p: Product) => {
    setEditingProduct(p);
    setProductForm({
      title: p.title,
      description: p.description,
      category: p.category,
      image: p.image,
      price: p.price.toString(),
      stock: p.stock.toString(),
      rating: p.rating.toString(),
    });
    setProductModalOpen(true);
  };

  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const { title, description, category, image, price, stock, rating } = productForm;
    if (!title.trim() || !description.trim() || !image.trim() || price === "" || stock === "") {
      toast.error("Please fill out all product details.");
      return;
    }

    const payload = {
      title,
      description,
      category,
      image,
      price: parseFloat(price),
      stock: parseInt(stock),
      rating: parseFloat(rating),
    };

    try {
      if (editingProduct) {
        await productService.updateProduct(editingProduct.id, payload);
        toast.success("Product updated successfully!");
      } else {
        await productService.createProduct(payload);
        toast.success("Product added to store successfully!");
      }
      setProductModalOpen(false);
      loadDashboardData();
    } catch (err: any) {
      console.error("Failed saving product:", err);
      toast.error(err.response?.data?.message || "Error saving product details.");
    }
  };

  const handleProductDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await productService.deleteProduct(id);
      toast.success("Product deleted successfully.");
      loadDashboardData();
    } catch (err) {
      console.error("Delete failure:", err);
      toast.error("Failed to delete product.");
    }
  };

  // Order status changes
  const handleStatusChange = async (orderId: string, nextStatus: string) => {
    try {
      await orderService.updateOrderStatus(orderId, nextStatus);
      toast.success(`Order status updated to '${nextStatus}'`);
      loadDashboardData();
      if (selectedOrder && selectedOrder.id === orderId) {
        setSelectedOrder((prev) => (prev ? { ...prev, status: nextStatus as any } : null));
      }
    } catch (err) {
      console.error("Status update failure", err);
      toast.error("Failed to update status.");
    }
  };

  if (loading && products.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-500 font-bold text-sm">Loading admin systems...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-10 px-4 sm:px-6 lg:px-8 text-left">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8 pb-4 border-b border-slate-200">
          <div>
            <h1 className="text-3xl font-display font-black text-slate-900 tracking-tight">Admin Control Panel</h1>
            <p className="text-sm text-slate-400 mt-1">Manage store products, shoppers, and invoices.</p>
          </div>
          <button
            onClick={loadDashboardData}
            className="px-4 py-2.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-bold text-sm rounded-xl transition-all cursor-pointer shadow-xs"
          >
            Refresh Data
          </button>
        </div>

        {/* Overview cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 flex items-center justify-between shadow-sm">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Gross Revenue</p>
              <h3 className="text-2xl font-display font-black text-blue-600 mt-1.5">${totalRevenue.toFixed(2)}</h3>
            </div>
            <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl border border-blue-100">
              <DollarSign className="w-6 h-6 animate-pulse" />
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-6 flex items-center justify-between shadow-sm">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Orders</p>
              <h3 className="text-2xl font-display font-black text-slate-900 mt-1.5">{totalOrders}</h3>
            </div>
            <div className="p-3 bg-purple-50 text-purple-600 rounded-2xl border border-purple-100">
              <ShoppingBag className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-6 flex items-center justify-between shadow-sm">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Store Inventory</p>
              <h3 className="text-2xl font-display font-black text-slate-900 mt-1.5">{totalProducts}</h3>
            </div>
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl border border-indigo-100">
              <Package className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-6 flex items-center justify-between shadow-sm">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Registered Users</p>
              <h3 className="text-2xl font-display font-black text-slate-900 mt-1.5">{totalUsers}</h3>
            </div>
            <div className="p-3 bg-green-50 text-green-600 rounded-2xl border border-green-100">
              <Users className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Panel tabs row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left panel switcher list */}
          <div className="lg:col-span-3 space-y-2 bg-white p-4 rounded-3xl border border-slate-200 shadow-sm">
            <button
              onClick={() => setActiveTab("overview")}
              className={`w-full py-3 px-4 rounded-xl font-bold text-sm text-left transition-colors cursor-pointer flex items-center gap-2 ${
                activeTab === "overview" ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              Store Overview
            </button>
            <button
              onClick={() => setActiveTab("products")}
              className={`w-full py-3 px-4 rounded-xl font-bold text-sm text-left transition-colors cursor-pointer flex items-center gap-2 ${
                activeTab === "products" ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Package className="w-4 h-4" />
              Manage Products ({products.length})
            </button>
            <button
              onClick={() => setActiveTab("orders")}
              className={`w-full py-3 px-4 rounded-xl font-bold text-sm text-left transition-colors cursor-pointer flex items-center gap-2 ${
                activeTab === "orders" ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              Manage Orders ({orders.length})
            </button>
            <button
              onClick={() => setActiveTab("users")}
              className={`w-full py-3 px-4 rounded-xl font-bold text-sm text-left transition-colors cursor-pointer flex items-center gap-2 ${
                activeTab === "users" ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Users className="w-4 h-4" />
              Manage Users ({users.length})
            </button>
          </div>

          {/* Right main sub-views panels */}
          <div className="lg:col-span-9 bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm">
            {/* Overview sub-tab */}
            {activeTab === "overview" && (
              <div>
                <h2 className="text-xl font-display font-extrabold text-slate-900 mb-2">Store Overview Metrics</h2>
                <p className="text-sm text-slate-400 mb-6">Brief summary of recent billing logs and metrics.</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Recent Orders table preview */}
                  <div className="border border-slate-100 rounded-2xl p-5 bg-slate-50/30">
                    <h3 className="font-display font-extrabold text-xs tracking-wider uppercase mb-4 text-blue-600">
                      Recent Billings
                    </h3>
                    {orders.length === 0 ? (
                      <p className="text-sm text-slate-400">No logs placed.</p>
                    ) : (
                      <div className="space-y-3">
                        {orders.slice(0, 5).map((order) => (
                          <div key={order.id} className="flex justify-between items-center text-sm bg-white p-3.5 rounded-xl border border-slate-100 shadow-2xs">
                            <div>
                              <p className="font-bold text-slate-900">{order.userName}</p>
                              <p className="text-xs text-slate-400">
                                {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : "N/A"}
                              </p>
                            </div>
                            <span className="font-display font-black text-slate-950">${order.totalPrice.toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Category Spread summary */}
                  <div className="border border-slate-100 rounded-2xl p-5 bg-slate-50/30">
                    <h3 className="font-display font-extrabold text-xs tracking-wider uppercase mb-4 text-blue-600">
                      Top Products Category Counts
                    </h3>
                    <div className="space-y-3">
                      {["Electronics", "Accessories", "Home & Kitchen", "Bags", "Apparel", "Office"].map((category) => {
                        const count = products.filter((p) => p.category === category).length;
                        return (
                          <div key={category} className="flex justify-between text-sm items-center bg-white p-3.5 rounded-xl border border-slate-100 shadow-2xs">
                            <span className="font-bold text-slate-600">{category}</span>
                            <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-bold">
                              {count} items
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Products sub-tab */}
            {activeTab === "products" && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h2 className="text-xl font-display font-extrabold text-slate-900">Manage Products</h2>
                    <p className="text-sm text-slate-400">Edit, remove or append catalog models.</p>
                  </div>
                  <button
                    onClick={handleOpenAddModal}
                    className="flex items-center gap-1.5 py-3 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md hover:shadow-blue-500/20 transition-all cursor-pointer"
                  >
                    <PlusCircle className="w-4 h-4" />
                    Add Product
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-400 text-xs font-bold uppercase tracking-wider">
                        <th className="py-3 px-4">Item</th>
                        <th className="py-3 px-4">Category</th>
                        <th className="py-3 px-4">Price</th>
                        <th className="py-3 px-4">Stock</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      {products.map((p) => (
                        <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="py-3.5 px-4 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl overflow-hidden bg-slate-50 border border-slate-200 shrink-0">
                              <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                            </div>
                            <span className="font-bold text-slate-900 line-clamp-1">{p.title}</span>
                          </td>
                          <td className="py-3.5 px-4 text-slate-400 font-bold text-xs">{p.category}</td>
                          <td className="py-3.5 px-4 font-display font-bold text-slate-900">${p.price.toFixed(2)}</td>
                          <td className="py-3.5 px-4">
                            {p.stock <= 0 ? (
                              <span className="text-red-500 font-bold bg-red-50 px-2.5 py-1 rounded-md text-xs">
                                Out of Stock
                              </span>
                            ) : p.stock < 5 ? (
                              <span className="text-amber-500 font-bold bg-amber-50 px-2.5 py-1 rounded-md text-xs">
                                {p.stock} Low
                              </span>
                            ) : (
                              <span className="text-green-600 font-bold bg-green-50 px-2.5 py-1 rounded-md text-xs">
                                {p.stock} units
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <div className="flex gap-2 justify-end">
                              <button
                                onClick={() => handleOpenEditModal(p)}
                                className="p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 border border-slate-100 hover:border-blue-200 rounded-xl cursor-pointer bg-white shadow-3xs"
                                title="Edit Product"
                              >
                                <Edit className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleProductDelete(p.id)}
                                className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 border border-slate-100 hover:border-red-200 rounded-xl cursor-pointer bg-white shadow-3xs"
                                title="Delete Product"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Orders sub-tab */}
            {activeTab === "orders" && (
              <div>
                <h2 className="text-xl font-display font-extrabold text-slate-900 mb-1">Manage Orders</h2>
                <p className="text-sm text-slate-400 mb-6">Review invoices and adjust ship statuses.</p>

                <div className="overflow-x-auto mb-8">
                  <table className="w-full text-sm text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-400 text-xs font-bold uppercase tracking-wider">
                        <th className="py-3 px-4">Order ID</th>
                        <th className="py-3 px-4">Client</th>
                        <th className="py-3 px-4">Total Price</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      {orders.map((order) => (
                        <tr key={order.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="py-3.5 px-4 font-mono font-bold text-xs select-all text-blue-600">{order.id}</td>
                          <td className="py-3.5 px-4">
                            <p className="font-bold text-slate-900">{order.userName}</p>
                            <p className="text-xs text-slate-400">{order.userEmail}</p>
                          </td>
                          <td className="py-3.5 px-4 font-display font-bold text-slate-950">${order.totalPrice.toFixed(2)}</td>
                          <td className="py-3.5 px-4">
                            <select
                               value={order.status}
                               onChange={(e) => handleStatusChange(order.id, e.target.value)}
                               className={`text-xs font-bold border rounded-xl py-1.5 px-3 outline-hidden cursor-pointer ${
                                 order.status === "delivered"
                                   ? "bg-green-50 text-green-700 border-green-200"
                                   : order.status === "cancelled"
                                   ? "bg-red-50 text-red-700 border-red-200"
                                   : order.status === "shipped"
                                   ? "bg-indigo-50 text-indigo-700 border-indigo-200"
                                   : order.status === "processing"
                                   ? "bg-blue-50 text-blue-700 border-blue-200"
                                   : "bg-amber-50 text-amber-700 border-amber-200"
                               }`}
                            >
                              <option value="pending">Pending</option>
                              <option value="processing">Processing</option>
                              <option value="shipped">Shipped</option>
                              <option value="delivered">Delivered</option>
                              <option value="cancelled">Cancelled</option>
                            </select>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              onClick={() => setSelectedOrder(selectedOrder?.id === order.id ? null : order)}
                              className="inline-flex items-center gap-1 py-2 px-3 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:text-blue-600 hover:bg-blue-50 bg-white cursor-pointer shadow-3xs transition-colors"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              View Items
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Selected Order Detailed Drawer panel */}
                {selectedOrder && (
                  <div className="border border-slate-200 rounded-2xl p-6 bg-slate-50/50 mt-6 animate-fade-in text-left">
                    <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-200">
                      <h3 className="font-display font-black text-slate-900 text-base">Invoice Details: {selectedOrder.id}</h3>
                      <button onClick={() => setSelectedOrder(null)} className="text-slate-400 hover:text-slate-600 font-bold cursor-pointer">
                        ✕ Close
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                      {/* Shipping info coordinates */}
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Delivery Coordinates</p>
                        <p className="font-bold text-slate-900">{selectedOrder.shippingAddress.fullName}</p>
                        <p className="text-slate-600 mt-1">{selectedOrder.shippingAddress.address}</p>
                        <p className="text-slate-600">
                          {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state}, {selectedOrder.shippingAddress.pincode}
                        </p>
                        <p className="text-slate-600 mt-1 font-semibold">Ph: {selectedOrder.shippingAddress.phone}</p>
                        <p className="text-slate-400 mt-2 text-xs">Payment Method: <span className="font-bold text-slate-700">{selectedOrder.paymentMethod}</span></p>
                      </div>

                      {/* Items lists */}
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Line Items</p>
                        <div className="space-y-3 max-h-48 overflow-y-auto no-scrollbar pr-1">
                          {selectedOrder.items.map((it) => (
                            <div key={it.productId} className="flex justify-between items-center bg-white p-2.5 rounded-xl border border-slate-100">
                              <span className="text-slate-700 font-bold text-xs">
                                {it.title} <span className="text-xs text-slate-400 font-bold">x{it.quantity}</span>
                              </span>
                              <span className="font-display font-bold text-slate-950 text-xs">${(it.price * it.quantity).toFixed(2)}</span>
                            </div>
                          ))}
                        </div>
                        <div className="border-t border-slate-200 mt-4 pt-3 flex justify-between font-display font-black text-base text-slate-950">
                          <span>Total Paid:</span>
                          <span className="text-blue-600">${selectedOrder.totalPrice.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Users sub-tab */}
            {activeTab === "users" && (
              <div>
                <h2 className="text-xl font-display font-extrabold text-slate-900 mb-1">Registered Users</h2>
                <p className="text-sm text-slate-400 mb-6">List of customer and administrator profiles.</p>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-400 text-xs font-bold uppercase tracking-wider">
                        <th className="py-3 px-4">User Name</th>
                        <th className="py-3 px-4">Email</th>
                        <th className="py-3 px-4">Role</th>
                        <th className="py-3 px-4">Created At</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      {users.map((user) => (
                        <tr key={user.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="py-3.5 px-4 font-bold text-slate-900">{user.name}</td>
                          <td className="py-3.5 px-4 text-slate-400 font-semibold">{user.email}</td>
                          <td className="py-3.5 px-4">
                            {user.role === "admin" ? (
                              <span className="px-2.5 py-1 text-[10px] font-bold bg-purple-50 text-purple-700 rounded-md border border-purple-200 uppercase tracking-wider">
                                Administrator
                              </span>
                            ) : (
                              <span className="px-2.5 py-1 text-[10px] font-bold bg-blue-50 text-blue-700 rounded-md border border-blue-200 uppercase tracking-wider">
                                Customer
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-slate-400 text-xs">
                            {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "N/A"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Product Form Modal (Handles Add and Edit Products) */}
      {productModalOpen && (
        <div className="fixed inset-0 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 max-w-lg w-full text-left shadow-2xl relative">
            <button
              onClick={() => setProductModalOpen(false)}
              className="absolute right-6 top-6 text-slate-400 hover:text-slate-600 font-bold text-lg cursor-pointer"
            >
              ✕
            </button>

            <h2 className="text-xl font-display font-extrabold text-slate-900 mb-6 flex items-center gap-1.5">
              <FilePlus className="w-5 h-5 text-blue-600" />
              {editingProduct ? "Edit Product Specifications" : "Create New Product model"}
            </h2>

            <form onSubmit={handleProductSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1.5">Product Title</label>
                <input
                  type="text"
                  value={productForm.title}
                  onChange={(e) => setProductForm({ ...productForm, title: e.target.value })}
                  placeholder="e.g. Ergonomic Office Desk Chair"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 text-sm outline-hidden font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1.5">Description Summary</label>
                <textarea
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  placeholder="Provide specifications and key selling features of item..."
                  rows={3}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 text-sm outline-hidden font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-1.5">Category</label>
                  <select
                    value={productForm.category}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 text-sm outline-hidden cursor-pointer font-bold"
                  >
                    <option value="Electronics">Electronics</option>
                    <option value="Accessories">Accessories</option>
                    <option value="Home & Kitchen">Home & Kitchen</option>
                    <option value="Bags">Bags</option>
                    <option value="Office">Office</option>
                    <option value="Apparel">Apparel</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-1.5">Unit Price ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0.01"
                    value={productForm.price}
                    onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                    placeholder="99.99"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 text-sm outline-hidden font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-1.5">Initial Stock Level</label>
                  <input
                    type="number"
                    min="0"
                    value={productForm.stock}
                    onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })}
                    placeholder="25"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 text-sm outline-hidden font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-1.5">Starting Rating (0-5)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="1"
                    max="5"
                    value={productForm.rating}
                    onChange={(e) => setProductForm({ ...productForm, rating: e.target.value })}
                    placeholder="4.5"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 text-sm outline-hidden font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1.5">Product Image URL</label>
                <input
                  type="url"
                  value={productForm.image}
                  onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 text-sm outline-hidden font-medium"
                />
              </div>

              <div className="flex gap-4 pt-4 justify-end">
                <button
                  type="button"
                  onClick={() => setProductModalOpen(false)}
                  className="px-5 py-3 rounded-xl border border-slate-250 text-slate-700 font-bold text-sm hover:bg-slate-50 cursor-pointer bg-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md cursor-pointer"
                >
                  {editingProduct ? "Save Changes" : "Create Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default AdminDashboard;
