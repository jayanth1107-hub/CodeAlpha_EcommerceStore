import { Response } from "express";
import { OrderStore, IOrder, IOrderItem, IShippingAddress } from "../models/Order";
import { ProductStore } from "../models/Product";
import { UserStore } from "../models/User";
import { AuthenticatedRequest } from "../middleware/auth";

export const createOrder = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: "Unauthorized access." });
      return;
    }

    const { items, shippingAddress, paymentMethod } = req.body as {
      items: { productId: string; quantity: number }[];
      shippingAddress: IShippingAddress;
      paymentMethod: string;
    };

    if (!items || items.length === 0) {
      res.status(400).json({ message: "No items placed in order." });
      return;
    }

    if (!shippingAddress || !shippingAddress.fullName || !shippingAddress.phone || !shippingAddress.address || !shippingAddress.city || !shippingAddress.state || !shippingAddress.pincode) {
      res.status(400).json({ message: "Complete shipping address is required." });
      return;
    }

    // Resolve user details
    const user = await UserStore.findById(req.user.id);
    if (!user) {
      res.status(404).json({ message: "Authenticated user not found." });
      return;
    }

    // Process items, verify pricing and check inventory stock
    const orderItems: IOrderItem[] = [];
    let totalPrice = 0;

    for (const item of items) {
      const product = await ProductStore.findById(item.productId);
      if (!product) {
        res.status(404).json({ message: `Product with ID ${item.productId} not found.` });
        return;
      }

      if (product.stock < item.quantity) {
        res.status(400).json({
          message: `Insufficient stock for product '${product.title}'. Only ${product.stock} left in stock.`,
        });
        return;
      }

      // Deduct inventory stock
      const updatedStock = product.stock - item.quantity;
      await ProductStore.findByIdAndUpdate(product.id, { stock: updatedStock });

      const itemTotal = product.price * item.quantity;
      totalPrice += itemTotal;

      orderItems.push({
        productId: product.id,
        title: product.title,
        price: product.price,
        quantity: item.quantity,
        image: product.image,
      });
    }

    const newOrder: Omit<IOrder, "id"> = {
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      items: orderItems,
      totalPrice: Number(totalPrice.toFixed(2)),
      shippingAddress,
      paymentMethod: paymentMethod || "Credit Card",
      status: "pending",
    };

    const createdOrder = await OrderStore.create(newOrder);

    res.status(201).json({
      message: "Order placed successfully!",
      order: createdOrder,
    });
  } catch (error) {
    console.error("Create order error:", error);
    res.status(500).json({ message: "Server error while creating order." });
  }
};

export const getMyOrders = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: "Unauthorized access." });
      return;
    }

    // Fetch orders belonging to user
    const orders = await OrderStore.find({ userId: req.user.id });
    // Sort orders from newest to oldest
    orders.sort((a, b) => {
      const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      return dateB - dateA;
    });

    res.json(orders);
  } catch (error) {
    console.error("Get user orders error:", error);
    res.status(500).json({ message: "Server error while fetching your orders." });
  }
};

export const getAllOrders = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const orders = await OrderStore.find();
    // Sort newest to oldest
    orders.sort((a, b) => {
      const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      return dateB - dateA;
    });

    res.json(orders);
  } catch (error) {
    console.error("Get all orders error:", error);
    res.status(500).json({ message: "Server error while fetching all orders." });
  }
};

export const updateOrderStatus = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { status } = req.body as { status: IOrder["status"] };

    const allowedStatuses = ["pending", "processing", "shipped", "delivered", "cancelled"];
    if (!status || !allowedStatuses.includes(status)) {
      res.status(400).json({ message: "Invalid status value provided." });
      return;
    }

    const order = await OrderStore.findById(id);
    if (!order) {
      res.status(404).json({ message: "Order not found." });
      return;
    }

    // Update order status
    const updatedOrder = await OrderStore.findByIdAndUpdate(id, { status });

    res.json({
      message: `Order status updated to '${status}' successfully!`,
      order: updatedOrder,
    });
  } catch (error) {
    console.error("Update order status error:", error);
    res.status(500).json({ message: "Server error while updating order status." });
  }
};
