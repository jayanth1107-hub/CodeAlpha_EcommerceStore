import { Request, Response } from "express";
import { ProductStore, IProduct } from "../models/Product";
import { AuthenticatedRequest } from "../middleware/auth";

export const getProducts = async (req: Request, res: Response): Promise<void> => {
  try {
    const { category, search, sort } = req.query;
    let products = await ProductStore.find();

    // Filtering by category
    if (category && typeof category === "string" && category !== "All") {
      products = products.filter(
        (p) => p.category.toLowerCase() === category.toLowerCase()
      );
    }

    // Search query matching
    if (search && typeof search === "string" && search.trim() !== "") {
      const query = search.toLowerCase().trim();
      products = products.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      );
    }

    // Sorting
    if (sort && typeof sort === "string") {
      switch (sort) {
        case "price-asc":
          products.sort((a, b) => a.price - b.price);
          break;
        case "price-desc":
          products.sort((a, b) => b.price - a.price);
          break;
        case "rating-desc":
          products.sort((a, b) => b.rating - a.rating);
          break;
        case "newest":
        default:
          // Fallback to sorting by id or created date
          products.sort((a, b) => {
            const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
            const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
            return dateB - dateA;
          });
          break;
      }
    }

    res.json(products);
  } catch (error) {
    console.error("Get products error:", error);
    res.status(500).json({ message: "Server error while fetching products." });
  }
};

export const getProductById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const product = await ProductStore.findById(id);

    if (!product) {
      res.status(404).json({ message: "Product not found." });
      return;
    }

    res.json(product);
  } catch (error) {
    console.error("Get product by ID error:", error);
    res.status(500).json({ message: "Server error while fetching product detail." });
  }
};

export const createProduct = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { title, description, category, image, price, stock, rating } = req.body;

    if (!title || !description || !category || !image || price === undefined || stock === undefined) {
      res.status(400).json({ message: "All fields are required to create a product." });
      return;
    }

    const priceNum = Number(price);
    const stockNum = Number(stock);
    const ratingNum = rating !== undefined ? Number(rating) : 4.5;

    if (isNaN(priceNum) || priceNum <= 0) {
      res.status(400).json({ message: "Price must be a positive number." });
      return;
    }

    if (isNaN(stockNum) || stockNum < 0) {
      res.status(400).json({ message: "Stock cannot be negative." });
      return;
    }

    const newProduct: Omit<IProduct, "id"> = {
      title: title.trim(),
      description: description.trim(),
      category: category.trim(),
      image: image.trim(),
      price: priceNum,
      stock: stockNum,
      rating: ratingNum,
    };

    const createdProduct = await ProductStore.create(newProduct);
    res.status(201).json({ message: "Product created successfully", product: createdProduct });
  } catch (error) {
    console.error("Create product error:", error);
    res.status(500).json({ message: "Server error while creating product." });
  }
};

export const updateProduct = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { title, description, category, image, price, stock, rating } = req.body;

    const existingProduct = await ProductStore.findById(id);
    if (!existingProduct) {
      res.status(404).json({ message: "Product not found." });
      return;
    }

    const updateData: Partial<IProduct> = {};
    if (title !== undefined) updateData.title = title.trim();
    if (description !== undefined) updateData.description = description.trim();
    if (category !== undefined) updateData.category = category.trim();
    if (image !== undefined) updateData.image = image.trim();
    if (price !== undefined) {
      const priceNum = Number(price);
      if (isNaN(priceNum) || priceNum <= 0) {
        res.status(400).json({ message: "Price must be a positive number." });
        return;
      }
      updateData.price = priceNum;
    }
    if (stock !== undefined) {
      const stockNum = Number(stock);
      if (isNaN(stockNum) || stockNum < 0) {
        res.status(400).json({ message: "Stock cannot be negative." });
        return;
      }
      updateData.stock = stockNum;
    }
    if (rating !== undefined) {
      updateData.rating = Number(rating);
    }

    const updatedProduct = await ProductStore.findByIdAndUpdate(id, updateData);
    res.json({ message: "Product updated successfully", product: updatedProduct });
  } catch (error) {
    console.error("Update product error:", error);
    res.status(500).json({ message: "Server error while updating product." });
  }
};

export const deleteProduct = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const deletedProduct = await ProductStore.findByIdAndDelete(id);

    if (!deletedProduct) {
      res.status(404).json({ message: "Product not found." });
      return;
    }

    res.json({ message: "Product deleted successfully", product: deletedProduct });
  } catch (error) {
    console.error("Delete product error:", error);
    res.status(500).json({ message: "Server error while deleting product." });
  }
};
