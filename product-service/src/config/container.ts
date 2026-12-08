import { PrismaCategoryRepository } from "../infrastructure/repositories/PrismaCategoryRepository.js";
import { PrismaProductRepository } from "../infrastructure/repositories/PrismaProductRepository.js";
import { PrismaComboRepository } from "../infrastructure/repositories/PrismaComboRepository.js";

// Category use cases
import { CreateCategory } from "../application/uses-case/category/CreateCategory.js";
import { UpdateCategory } from "../application/uses-case/category/UpdateCategory.js";
import { ListCategories } from "../application/uses-case/category/ListCategories.js";
import { GetCategoryById } from "../application/uses-case/category/GetCategoryById.js";
import { DeleteCategory } from "../application/uses-case/category/DeleteCategory.js";
import { ListCategoriesWithProducts } from "../application/uses-case/category/ListCategoriesWithProducts.js";

// Product use cases
import { CreateProduct } from "../application/uses-case/product/CreateProduct.js";
import { UpdateProduct } from "../application/uses-case/product/UpdateProduct.js";
import { ListProducts } from "../application/uses-case/product/ListProducts.js";
import { GetProductById } from "../application/uses-case/product/GetProductById.js";
import { DeleteProduct } from "../application/uses-case/product/DeleteProduct.js";
import { ChangeProductAvailability } from "../application/uses-case/product/ChangeProductAvailability.js";

// Combo use cases
import { CreateCombo } from "../application/uses-case/combo/CreateCombo.js";
import { UpdateCombo } from "../application/uses-case/combo/UpdateCombo.js";
import { ListCombos } from "../application/uses-case/combo/ListCombos.js";
import { GetComboById } from "../application/uses-case/combo/GetComboById.js";
import { ChangeComboAvailability } from "../application/uses-case/combo/ChangeComboAvailability.js";
import { DeleteCombo } from "../application/uses-case/combo/DeleteCombo.js";




import { PrismaFavoriteRepository } from "../infrastructure/repositories/PrismaFavoriteRepository.js";
import { ListMyFavorites } from "../application/uses-case/favorite/ListMyFavorites.js";
import { AddFavorite } from "../application/uses-case/favorite/AddFavorite.js";
import { RemoveFavorite } from "../application/uses-case/favorite/RemoveFavorite.js";



import { PrismaComboFavoriteRepository } from "../infrastructure/repositories/PrismaComboFavoriteRepository.js";
import { ListMyComboFavorites } from "../application/uses-case/favorite/ListMyComboFavorites.js";
import { AddComboFavorite } from "../application/uses-case/favorite/AddComboFavorite.js";
import { RemoveComboFavorite } from "../application/uses-case/favorite/RemoveComboFavorite.js";

/*
 * Repositories
 */

export const categoryRepository =
  new PrismaCategoryRepository();

export const productRepository =
  new PrismaProductRepository();

export const comboRepository =
  new PrismaComboRepository();

  export const comboFavoriteRepository =
  new PrismaComboFavoriteRepository();

export const favoriteRepository = new PrismaFavoriteRepository();

/*
 * Category use cases
 */

export const createCategory =
  new CreateCategory(categoryRepository);

export const updateCategory =
  new UpdateCategory(categoryRepository);

export const listCategories =
  new ListCategories(categoryRepository);

export const listCategoriesWithProducts =
  new ListCategoriesWithProducts(categoryRepository);

export const getCategoryById =
  new GetCategoryById(categoryRepository);

/*
 * Product use cases
 */

export const createProduct =
  new CreateProduct(
    productRepository,
    categoryRepository,
  );

export const updateProduct =
  new UpdateProduct(
    productRepository,
    categoryRepository,
  );

export const listProducts =
  new ListProducts(productRepository);

export const getProductById =
  new GetProductById(productRepository);

export const changeProductAvailability =
  new ChangeProductAvailability(productRepository);

export const deleteProduct =
  new DeleteProduct(productRepository);

/*
 * Combo use cases
 */

export const createCombo =
  new CreateCombo(
    comboRepository,
    productRepository,
  );

export const updateCombo =
  new UpdateCombo(
    comboRepository,
    productRepository,
  );

export const listCombos =
  new ListCombos(comboRepository);

export const getComboById =
  new GetComboById(comboRepository);

export const changeComboAvailability =
  new ChangeComboAvailability(comboRepository);

export const deleteCategory =
  new DeleteCategory(categoryRepository);

export const deleteCombo =
  new DeleteCombo(comboRepository);





export const listMyFavorites =
  new ListMyFavorites(favoriteRepository);

export const addFavorite =
  new AddFavorite(favoriteRepository, productRepository);

export const removeFavorite =
  new RemoveFavorite(favoriteRepository);



export const listMyComboFavorites =
  new ListMyComboFavorites(comboFavoriteRepository);

export const addComboFavorite =
  new AddComboFavorite(comboFavoriteRepository, comboRepository);

export const removeComboFavorite =
  new RemoveComboFavorite(comboFavoriteRepository);