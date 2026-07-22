import React, { useEffect, useState } from "react";
import { orderService } from "../services/api";
import { Order } from "../types";
import { Clock, Truck, CheckCircle, AlertTriangle, HelpCircle, PackageOpen } from "lucide-react";
import { Link } from "react-router-dom";

export const MyOrders: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await orderService.getMyOrders();
        setOrders(data);
      } catch (err) {
        console.error("Error fetching orders", err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const getStatusBadge = (status: Order["status"]) => {
    switch (status) {
      case "pending":
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200">
            <Clock className="w-3.5 h-3.5" />
            Pending
          </span>
        );
      case "processing":
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
            <HelpCircle className="w-3.5 h-3.5" />
            Processing
          </span>
        );
      case "shipped":
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
            <Truck className="w-3.5 h-3.5" />
            Shipped
          </span>
        );
      case "delivered":
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-green-50 text-green-700 border border-green-200">
            <CheckCircle className="w-3.5 h-3.5" />
            Delivered
          </span>
        );
      case "cancelled":
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-red-50 text-red-700 border border-red-200">
            <AlertTriangle className="w-3.5 h-3.5" />
            Cancelled
          </span>
        );
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-500 font-bold text-sm">Retrieving your orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-display font-black text-slate-900 mb-8 tracking-tight text-left">My Orders</h1>

        {orders.length === 0 ? (
          <div className="text-center py-16 bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
            <div className="w-16 h-16 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-6">
              <PackageOpen className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-display font-extrabold text-slate-900">No Orders Found</h2>
            <p className="text-slate-500 text-sm mt-2 max-w-sm mx-auto leading-relaxed font-light">
              You haven't placed any orders yet. Once you make a purchase, your billing and shipping records will appear here!
            </p>
            <Link
              to="/products"
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl transition-colors cursor-pointer"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm text-left"
              >
                {/* Header info */}
                <div className="bg-slate-50 px-6 py-5 border-b border-slate-200 flex flex-wrap justify-between items-center gap-3 text-sm">
                  <div className="flex flex-wrap gap-6">
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">DATE PLACED</p>
                      <p className="font-bold text-slate-700 mt-0.5">
                        {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : "N/A"}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">TOTAL PRICE</p>
                      <p className="font-display font-black text-blue-600 mt-0.5">${order.totalPrice.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">ORDER ID</p>
                      <p className="font-mono text-slate-700 font-bold mt-0.5 text-xs select-all">{order.id}</p>
                    </div>
                  </div>
                  <div>{getStatusBadge(order.status)}</div>
                </div>

                {/* Items list */}
                <div className="p-6 divide-y divide-slate-100">
                  {order.items.map((item) => (
                    <div key={item.productId} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-xl overflow-hidden bg-slate-50 border border-slate-200 shrink-0">
                          <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="font-display font-bold text-slate-900 line-clamp-1">{item.title}</p>
                          <p className="text-xs text-slate-400 mt-1 font-semibold">
                            Qty: {item.quantity} × ${item.price.toFixed(2)}
                          </p>
                        </div>
                      </div>
                      <span className="font-display font-bold text-slate-950 text-sm">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Shipping summary footer */}
                <div className="bg-slate-50/50 px-6 py-4 border-t border-slate-100 flex flex-wrap justify-between text-xs text-slate-500 gap-2">
                  <span>
                    Sent to: <span className="text-slate-700 font-bold">{order.shippingAddress.fullName}</span>,{" "}
                    {order.shippingAddress.address}, {order.shippingAddress.city}
                  </span>
                  <span>Paid via: <span className="text-slate-700 font-bold">{order.paymentMethod}</span></span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
export default MyOrders;
