import { NextFunction, Request, Response } from "express";
import { ClientError } from "../utils/errors";
import { checkUserExists } from "../services/user.service";
import { checkProductExists } from "../services/products.service";

const validateOrderFields = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { products } = req.body;
  console.log("Validating order fields:", { products });
  
  if (!products) {
    return next(new ClientError("Products array is required"));
  }
  
  if (!Array.isArray(products)) {
    return next(new ClientError("Products must be an array"));
  }
  
  if (products.length === 0) {
    return next(new ClientError("Order must have at least one item"));
  }
  
  next();
};

const validateItemsExist = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { products } = req.body;
  console.log("Validating products exist:", products);

  try {
    for (const itemId of products) {
      console.log("Checking product ID:", itemId);
      const exists = await checkProductExists(itemId);
      if (!exists) {
        console.log("Product not found:", itemId);
        return next(
          new ClientError(`Product with ID ${itemId} does not exist in the database`)
        );
      }
    }
    console.log("All products validated successfully");
    next();
  } catch (error) {
    console.error("Error validating products:", error);
    return next(new ClientError("Error validating products"));
  }
};

export default [validateOrderFields, validateItemsExist];
