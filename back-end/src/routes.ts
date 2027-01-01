import express, { Router, type Request, type Response } from "express";
import { auth, login, logout, register } from "./controller/UserController.js";
import { authMiddlawere } from "./middlewares/authMiddlawere.js";
import { deleteProduct, getProducts } from "./controller/ProductController.js";

export const router = Router();

// Rotas de usuário
router.post("/login", login);
router.post("/register", register);
router.get("/me", authMiddlawere, auth);
router.post("/logout", authMiddlawere, logout);

// Rota de Produto
router.get("/get-products", getProducts);
router.delete("/delete-product/:id", deleteProduct);
