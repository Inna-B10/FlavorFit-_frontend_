/* eslint-disable */
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type Maybe<T> = T | null;
export type InputMaybe<T> = T | null | undefined;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  /** A date-time string at UTC, such as 2019-12-03T09:54:33Z, compliant with the date-time format. */
  DateTime: { input: any; output: any; }
  /** Decimal custom scalar type */
  Decimal: { input: any; output: any; }
};

export const ActivityLevel = {
  Active: 'ACTIVE',
  LightlyActive: 'LIGHTLY_ACTIVE',
  ModeratelyActive: 'MODERATELY_ACTIVE',
  Sedentary: 'SEDENTARY',
  VeryActive: 'VERY_ACTIVE'
} as const;

export type ActivityLevel = typeof ActivityLevel[keyof typeof ActivityLevel];
export type AddManyItemsToCartInputInput = {
  listId: Scalars['String']['input'];
};

export type AddOneItemToCartInput = {
  listItemId: Scalars['String']['input'];
};

export type AdminRecipeDraftModel = {
  calories?: Maybe<Scalars['Int']['output']>;
  cookingTime?: Maybe<Scalars['Int']['output']>;
  createdAt: Scalars['DateTime']['output'];
  description: Scalars['String']['output'];
  difficulty: Difficulty;
  dishType: DishType;
  images: Array<RecipeDraftImageModel>;
  ingredients: Array<IngredientDraftModel>;
  nutritionFacts?: Maybe<NutritionFactDraftModel>;
  publishedRecipeId?: Maybe<Scalars['String']['output']>;
  recipeDraftId: Scalars['String']['output'];
  recipeSteps: Array<RecipeStepDraftModel>;
  reviewNote?: Maybe<Scalars['String']['output']>;
  reviewNoteEditor?: Maybe<UserModel>;
  reviewNoteUpdatedAt?: Maybe<Scalars['DateTime']['output']>;
  reviewedAt?: Maybe<Scalars['DateTime']['output']>;
  reviewer?: Maybe<UserModel>;
  status: RecipeDraftStatus;
  tags: Array<Scalars['String']['output']>;
  title: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
  user?: Maybe<UserModel>;
  userId: Scalars['String']['output'];
};

export type AdminUpdateRecipeDraftInput = {
  calories?: InputMaybe<Scalars['Int']['input']>;
  cookingTime?: InputMaybe<Scalars['Int']['input']>;
  description: Scalars['String']['input'];
  difficulty: Difficulty;
  dishType: DishType;
  images?: InputMaybe<Array<RecipeImageInput>>;
  nutritionFacts?: InputMaybe<NutritionFactsInput>;
  recipeSteps: Array<CreateRecipeStepInput>;
  tags: Array<Scalars['String']['input']>;
  title: Scalars['String']['input'];
};

export type AuthResponse = {
  user: UserModel;
};

export type CartItemModel = {
  cartItemId: Scalars['String']['output'];
  goodsCount?: Maybe<Scalars['Decimal']['output']>;
  product: ProductModel;
  productVariant?: Maybe<ProductVariantModel>;
  requiredByRecipes: Array<CartItemRequiredAmountModel>;
  requirements: Array<CartItemRequirementModel>;
};

export type CartItemRequiredAmountModel = {
  recipeUnit: RecipeUnit;
  requiredAmount: Scalars['Decimal']['output'];
};

export type CartItemRequirementModel = {
  cartItemRequirementId: Scalars['String']['output'];
  listItem: ShoppingListItemForCartModel;
};

export type CartModel = {
  cartId: Scalars['String']['output'];
  cartItems: Array<CartItemModel>;
  createdAt: Scalars['DateTime']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type ChangePasswordInput = {
  currentPassword: Scalars['String']['input'];
  newPassword: Scalars['String']['input'];
};

export type CommentModel = {
  commentId: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  message: Scalars['String']['output'];
  recipeId: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
  userId: Scalars['String']['output'];
};

export type CourierModel = {
  courierId: Scalars['String']['output'];
  name: Scalars['String']['output'];
  phoneNumber: Scalars['String']['output'];
};

export type CreateCommentInput = {
  message: Scalars['String']['input'];
  recipeId: Scalars['String']['input'];
};

export type CreateIngredientDraftInput = {
  ingredientNote?: InputMaybe<Scalars['String']['input']>;
  productId?: InputMaybe<Scalars['String']['input']>;
  quantity?: InputMaybe<Scalars['Decimal']['input']>;
  rawProductName?: InputMaybe<Scalars['String']['input']>;
  recipeUnit?: InputMaybe<RecipeUnit>;
};

export type CreateIngredientInput = {
  ingredientNote?: InputMaybe<Scalars['String']['input']>;
  productId: Scalars['String']['input'];
  quantity: Scalars['Decimal']['input'];
  recipeUnit: RecipeUnit;
};

export type CreateOrderInput = {
  orderNote?: InputMaybe<Scalars['String']['input']>;
};

export type CreateProductFamilyInput = {
  familyName: Scalars['String']['input'];
};

export type CreateProductInput = {
  culinaryForm?: InputMaybe<CulinaryForm>;
  familyId?: InputMaybe<Scalars['String']['input']>;
  iconUrl?: InputMaybe<Scalars['String']['input']>;
  productName: Scalars['String']['input'];
  productVariants?: InputMaybe<Array<CreateProductVariantInput>>;
  recipeUnit: RecipeUnit;
  searchTerms?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type CreateProductVariantInput = {
  label: Scalars['String']['input'];
  price: Scalars['Decimal']['input'];
  pricingAmount: Scalars['Decimal']['input'];
  pricingUnit: SaleUnit;
  variantNote?: InputMaybe<Scalars['String']['input']>;
};

export type CreateRecipeDraftInput = {
  calories?: InputMaybe<Scalars['Int']['input']>;
  cookingTime?: InputMaybe<Scalars['Int']['input']>;
  description: Scalars['String']['input'];
  difficulty: Difficulty;
  dishType: DishType;
  images: Array<RecipeImageInput>;
  ingredients: Array<CreateIngredientDraftInput>;
  nutritionFacts?: InputMaybe<NutritionFactsInput>;
  recipeSteps: Array<CreateRecipeStepInput>;
  tags?: InputMaybe<Array<Scalars['String']['input']>>;
  title: Scalars['String']['input'];
};

export type CreateRecipeInput = {
  calories?: InputMaybe<Scalars['Int']['input']>;
  cookingTime?: InputMaybe<Scalars['Int']['input']>;
  description: Scalars['String']['input'];
  difficulty: Difficulty;
  dishType: DishType;
  images: Array<RecipeImageInput>;
  ingredients: Array<CreateIngredientInput>;
  nutritionFacts?: InputMaybe<NutritionFactsInput>;
  recipeSteps: Array<CreateRecipeStepInput>;
  tags?: InputMaybe<Array<Scalars['String']['input']>>;
  title: Scalars['String']['input'];
};

export type CreateRecipeStepInput = {
  content: Scalars['String']['input'];
  image?: InputMaybe<RecipeImageInput>;
  title?: InputMaybe<Scalars['String']['input']>;
};

export const CulinaryForm = {
  CannedJarred: 'CANNED_JARRED',
  Dried: 'DRIED',
  Extract: 'EXTRACT',
  Fresh: 'FRESH',
  Frozen: 'FROZEN',
  Other: 'OTHER',
  PasteSauce: 'PASTE_SAUCE',
  SpiceHerbSeasoning: 'SPICE_HERB_SEASONING'
} as const;

export type CulinaryForm = typeof CulinaryForm[keyof typeof CulinaryForm];
export const Difficulty = {
  Easy: 'EASY',
  Hard: 'HARD',
  Medium: 'MEDIUM'
} as const;

export type Difficulty = typeof Difficulty[keyof typeof Difficulty];
export const DishType = {
  Baking: 'BAKING',
  Dessert: 'DESSERT',
  Drink: 'DRINK',
  Main: 'MAIN',
  Salad: 'SALAD',
  Snack: 'SNACK',
  Soup: 'SOUP'
} as const;

export type DishType = typeof DishType[keyof typeof DishType];
export type FitnessProfileModel = {
  activityLevel?: Maybe<ActivityLevel>;
  armCm?: Maybe<Scalars['Int']['output']>;
  chestCm?: Maybe<Scalars['Int']['output']>;
  currentWeight?: Maybe<Scalars['Decimal']['output']>;
  heightCm?: Maybe<Scalars['Int']['output']>;
  nutritionGoal?: Maybe<NutritionGoal>;
  targetWeight?: Maybe<Scalars['Decimal']['output']>;
  thighCm?: Maybe<Scalars['Int']['output']>;
  updatedAt: Scalars['DateTime']['output'];
  waistCm?: Maybe<Scalars['Int']['output']>;
};

export type FitnessProfileUpdateInput = {
  activityLevel?: InputMaybe<ActivityLevel>;
  armCm?: InputMaybe<Scalars['Int']['input']>;
  chestCm?: InputMaybe<Scalars['Int']['input']>;
  currentWeight?: InputMaybe<Scalars['Decimal']['input']>;
  heightCm?: InputMaybe<Scalars['Int']['input']>;
  nutritionGoal?: InputMaybe<NutritionGoal>;
  targetWeight?: InputMaybe<Scalars['Decimal']['input']>;
  thighCm?: InputMaybe<Scalars['Int']['input']>;
  waistCm?: InputMaybe<Scalars['Int']['input']>;
};

export type FullProfileModel = {
  fitnessProfile?: Maybe<FitnessProfileModel>;
  userProfile?: Maybe<UserProfileModel>;
};

export type FullProfileUpdateInput = {
  fitnessProfile?: InputMaybe<FitnessProfileUpdateInput>;
  userProfile?: InputMaybe<UserProfileUpdateInput>;
};

export const Gender = {
  Female: 'FEMALE',
  Male: 'MALE'
} as const;

export type Gender = typeof Gender[keyof typeof Gender];
export type IngredientDraftModel = {
  ingredientDraftId: Scalars['String']['output'];
  ingredientNote?: Maybe<Scalars['String']['output']>;
  originalProductName?: Maybe<Scalars['String']['output']>;
  product?: Maybe<ProductModel>;
  productId?: Maybe<Scalars['String']['output']>;
  quantity?: Maybe<Scalars['Decimal']['output']>;
  rawProductName?: Maybe<Scalars['String']['output']>;
  recipeUnit?: Maybe<RecipeUnit>;
};

export type IngredientModel = {
  ingredientId: Scalars['String']['output'];
  ingredientNote?: Maybe<Scalars['String']['output']>;
  product: ProductModel;
  productId: Scalars['String']['output'];
  quantity: Scalars['Decimal']['output'];
  recipeUnit: RecipeUnit;
};

export type LoginInput = {
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
};

export type Mutation = {
  auth_changePassword: UserModel;
  auth_login: AuthResponse;
  auth_logout: Scalars['Boolean']['output'];
  auth_register: AuthResponse;
  auth_requestPasswordReset?: Maybe<Scalars['String']['output']>;
  auth_resendVerification?: Maybe<Scalars['String']['output']>;
  auth_resetPassword: Scalars['Boolean']['output'];
  auth_verifyEmail: AuthResponse;
  carts_addManyItemsToCart: CartModel;
  carts_addOneItemToCart: CartModel;
  carts_removeAllCartItems: CartModel;
  carts_removeCartItem: CartModel;
  carts_updateCartItemPurchase: CartModel;
  ordersAdmin_deleteOrder: Scalars['Boolean']['output'];
  orders_createOrder: OrderModel;
  productFamily_createFamily: ProductFamilyModel;
  productFamily_deleteFamily: ProductFamilyModel;
  productFamily_updateFamily: ProductFamilyModel;
  productVariants_createVariant: ProductVariantModel;
  productVariants_deleteVariant: ProductVariantModel;
  productVariants_updateVariant: ProductVariantModel;
  products_createProduct: ProductModel;
  products_deleteProduct: ProductModel;
  products_updateProduct: ProductModel;
  reactions_createComment: CommentModel;
  reactions_deleteComment: CommentModel;
  reactions_toggleLike: ToggleLikeResponse;
  reactions_updateComment: CommentModel;
  recipeDraftsAdmin_approveDraft: RecipeModel;
  recipeDraftsAdmin_rejectDraft: AdminRecipeDraftModel;
  recipeDraftsAdmin_resolveDraftIngredient: IngredientDraftModel;
  recipeDraftsAdmin_updateDraft: AdminRecipeDraftModel;
  recipeDraftsAdmin_updateReviewNote: AdminRecipeDraftModel;
  recipeDrafts_createDraft: RecipeDraftModel;
  recipeDrafts_updateDraft: RecipeDraftModel;
  recipesAdmin_createRecipe: RecipeModel;
  recipesAdmin_deleteRecipe: RecipeModel;
  recipesAdmin_updateRecipe: RecipeModel;
  recipes_updateRecipe: RecipeModel;
  shoppingLists_refreshRecipeIngList: ShoppingListModel;
  shoppingLists_removeRecipeFromList: ShoppingListModel;
  usersAdmin_deleteUser: Scalars['Boolean']['output'];
  users_deleteAvatar: Scalars['Boolean']['output'];
  users_updateAvatar: UserModel;
  users_updateFullProfile: FullProfileModel;
  users_updateMe: UserModel;
};


export type MutationAuth_ChangePasswordArgs = {
  data: ChangePasswordInput;
};


export type MutationAuth_LoginArgs = {
  data: LoginInput;
};


export type MutationAuth_RegisterArgs = {
  data: RegisterInput;
};


export type MutationAuth_RequestPasswordResetArgs = {
  data: RequestEmailActionsInput;
};


export type MutationAuth_ResendVerificationArgs = {
  data: RequestEmailActionsInput;
};


export type MutationAuth_ResetPasswordArgs = {
  data: ResetPasswordInput;
};


export type MutationAuth_VerifyEmailArgs = {
  token: Scalars['String']['input'];
};


export type MutationCarts_AddManyItemsToCartArgs = {
  input: AddManyItemsToCartInputInput;
};


export type MutationCarts_AddOneItemToCartArgs = {
  input: AddOneItemToCartInput;
};


export type MutationCarts_RemoveCartItemArgs = {
  input: RemoveCartItemInput;
};


export type MutationCarts_UpdateCartItemPurchaseArgs = {
  input: UpdateCartItemPurchaseInput;
};


export type MutationOrdersAdmin_DeleteOrderArgs = {
  orderId: Scalars['String']['input'];
};


export type MutationOrders_CreateOrderArgs = {
  input: CreateOrderInput;
};


export type MutationProductFamily_CreateFamilyArgs = {
  input: CreateProductFamilyInput;
};


export type MutationProductFamily_DeleteFamilyArgs = {
  familyId: Scalars['String']['input'];
};


export type MutationProductFamily_UpdateFamilyArgs = {
  familyId: Scalars['String']['input'];
  input: UpdateProductFamilyInput;
};


export type MutationProductVariants_CreateVariantArgs = {
  input: CreateProductVariantInput;
  productId: Scalars['String']['input'];
};


export type MutationProductVariants_DeleteVariantArgs = {
  productVariantId: Scalars['String']['input'];
};


export type MutationProductVariants_UpdateVariantArgs = {
  input: UpdateProductVariantInput;
  productVariantId: Scalars['String']['input'];
};


export type MutationProducts_CreateProductArgs = {
  input: CreateProductInput;
};


export type MutationProducts_DeleteProductArgs = {
  productId: Scalars['String']['input'];
};


export type MutationProducts_UpdateProductArgs = {
  input: UpdateProductInput;
  productId: Scalars['String']['input'];
};


export type MutationReactions_CreateCommentArgs = {
  input: CreateCommentInput;
};


export type MutationReactions_DeleteCommentArgs = {
  commentId: Scalars['String']['input'];
};


export type MutationReactions_ToggleLikeArgs = {
  recipeId: Scalars['String']['input'];
};


export type MutationReactions_UpdateCommentArgs = {
  commentId: Scalars['String']['input'];
  input: CreateCommentInput;
};


export type MutationRecipeDraftsAdmin_ApproveDraftArgs = {
  recipeDraftId: Scalars['String']['input'];
};


export type MutationRecipeDraftsAdmin_RejectDraftArgs = {
  input: RejectRecipeDraftInput;
  recipeDraftId: Scalars['String']['input'];
};


export type MutationRecipeDraftsAdmin_ResolveDraftIngredientArgs = {
  ingredientDraftId: Scalars['String']['input'];
  input: ResolveDraftIngredientInput;
  recipeDraftId: Scalars['String']['input'];
};


export type MutationRecipeDraftsAdmin_UpdateDraftArgs = {
  input: AdminUpdateRecipeDraftInput;
  recipeDraftId: Scalars['String']['input'];
};


export type MutationRecipeDraftsAdmin_UpdateReviewNoteArgs = {
  recipeDraftId: Scalars['String']['input'];
  reviewNote: Scalars['String']['input'];
};


export type MutationRecipeDrafts_CreateDraftArgs = {
  input: CreateRecipeDraftInput;
};


export type MutationRecipeDrafts_UpdateDraftArgs = {
  input: UpdateRecipeDraftInput;
  recipeDraftId: Scalars['String']['input'];
};


export type MutationRecipesAdmin_CreateRecipeArgs = {
  input: CreateRecipeInput;
};


export type MutationRecipesAdmin_DeleteRecipeArgs = {
  recipeId: Scalars['String']['input'];
};


export type MutationRecipesAdmin_UpdateRecipeArgs = {
  input: UpdateRecipeInput;
  recipeId: Scalars['String']['input'];
};


export type MutationRecipes_UpdateRecipeArgs = {
  input: UpdateRecipeInput;
  recipeId: Scalars['String']['input'];
};


export type MutationShoppingLists_RefreshRecipeIngListArgs = {
  input: RecipeInShoppingListInput;
};


export type MutationShoppingLists_RemoveRecipeFromListArgs = {
  input: RecipeInShoppingListInput;
};


export type MutationUsersAdmin_DeleteUserArgs = {
  userId: Scalars['String']['input'];
};


export type MutationUsers_UpdateAvatarArgs = {
  data: UpdateAvatarInput;
};


export type MutationUsers_UpdateFullProfileArgs = {
  data: FullProfileUpdateInput;
};


export type MutationUsers_UpdateMeArgs = {
  data: UserUpdateInput;
};

export type NutritionFactDraftModel = {
  carbohydrates?: Maybe<Scalars['Decimal']['output']>;
  factDraftId: Scalars['String']['output'];
  fats?: Maybe<Scalars['Decimal']['output']>;
  fiber?: Maybe<Scalars['Decimal']['output']>;
  protein?: Maybe<Scalars['Decimal']['output']>;
  sugar?: Maybe<Scalars['Decimal']['output']>;
};

export type NutritionFactsInput = {
  carbohydrates?: InputMaybe<Scalars['Decimal']['input']>;
  fats?: InputMaybe<Scalars['Decimal']['input']>;
  fiber?: InputMaybe<Scalars['Decimal']['input']>;
  protein?: InputMaybe<Scalars['Decimal']['input']>;
  sugar?: InputMaybe<Scalars['Decimal']['input']>;
};

export type NutritionFactsModel = {
  carbohydrates?: Maybe<Scalars['Decimal']['output']>;
  factId: Scalars['String']['output'];
  fats?: Maybe<Scalars['Decimal']['output']>;
  fiber?: Maybe<Scalars['Decimal']['output']>;
  protein?: Maybe<Scalars['Decimal']['output']>;
  recipeId: Scalars['String']['output'];
  sugar?: Maybe<Scalars['Decimal']['output']>;
};

export const NutritionGoal = {
  GainMuscle: 'GAIN_MUSCLE',
  LoseWeight: 'LOSE_WEIGHT',
  Maintain: 'MAINTAIN'
} as const;

export type NutritionGoal = typeof NutritionGoal[keyof typeof NutritionGoal];
export type OrderItemModel = {
  goodsCount: Scalars['Decimal']['output'];
  lineTotalAtPurchase: Scalars['Decimal']['output'];
  orderItemId: Scalars['String']['output'];
  priceAtPurchase: Scalars['Decimal']['output'];
  pricingAmountAtPurchase: Scalars['Decimal']['output'];
  pricingUnitAtPurchase: SaleUnit;
  productIconUrlAtPurchase: Scalars['String']['output'];
  productId?: Maybe<Scalars['String']['output']>;
  productNameAtPurchase: Scalars['String']['output'];
  productVariantLabelAtPurchase?: Maybe<Scalars['String']['output']>;
};

export type OrderModel = {
  courier?: Maybe<CourierModel>;
  courierId?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['DateTime']['output'];
  orderId: Scalars['String']['output'];
  orderItems: Array<OrderItemModel>;
  orderNote?: Maybe<Scalars['String']['output']>;
  orderReference: Scalars['String']['output'];
  recipes: Array<RecipeModel>;
  status: OrderStatus;
  totalPrice: Scalars['Decimal']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export const OrderStatus = {
  Canceled: 'CANCELED',
  Completed: 'COMPLETED',
  OnWay: 'ON_WAY',
  Pending: 'PENDING',
  Processing: 'PROCESSING'
} as const;

export type OrderStatus = typeof OrderStatus[keyof typeof OrderStatus];
export type ProductFamilyModel = {
  familyId: Scalars['String']['output'];
  familyName: Scalars['String']['output'];
};

export type ProductModel = {
  culinaryForm?: Maybe<CulinaryForm>;
  family?: Maybe<ProductFamilyModel>;
  iconUrl?: Maybe<Scalars['String']['output']>;
  isActive: Scalars['Boolean']['output'];
  productId: Scalars['String']['output'];
  productName: Scalars['String']['output'];
  productVariants?: Maybe<Array<ProductVariantModel>>;
  recipeUnit: RecipeUnit;
  searchTerms: Array<Scalars['String']['output']>;
};

export type ProductVariantModel = {
  label: Scalars['String']['output'];
  price: Scalars['Decimal']['output'];
  pricingAmount: Scalars['Decimal']['output'];
  pricingUnit: SaleUnit;
  productVariantId: Scalars['String']['output'];
  variantNote?: Maybe<Scalars['String']['output']>;
};

export type Query = {
  auth_newTokens: AuthResponse;
  auth_validateResetToken: Scalars['Boolean']['output'];
  carts_getMyCart: CartModel;
  ordersAdmin_getAllOrders: Array<OrderModel>;
  orders_getAllMyOrders: Array<OrderModel>;
  orders_getOrderById: OrderModel;
  orders_getOrderByReference: OrderModel;
  productFamily_getAllFamilies: Array<ProductFamilyModel>;
  productFamily_getFamilyById: ProductFamilyModel;
  productVariants_getAllVariantsForProduct: Array<ProductVariantModel>;
  productVariants_getVariantById: ProductVariantModel;
  products_getAllProducts: Array<ProductModel>;
  products_getProductById: ProductModel;
  products_getWithoutVariants: Array<ProductModel>;
  recipeDraftsAdmin_getAllDrafts: RecipeDraftsPaginationModel;
  recipeDraftsAdmin_getDraftById: AdminRecipeDraftModel;
  recipeDrafts_getAllMyDrafts: Array<RecipeDraftModel>;
  recipeDrafts_getDraftById: RecipeDraftModel;
  recipesAdmin_getAllRecipes: Array<RecipeModel>;
  recipesAdmin_getRecipeById: RecipeModel;
  recipes_getAllRecipes: Array<RecipeModel>;
  recipes_getRecipeBySlug: RecipeModel;
  shoppingListsAdmin_getAllShoppingLists: Array<ShoppingListModel>;
  usersAdmin_getAllUsers: Array<UserModel>;
  usersAdmin_getUserByEmail: UserModel;
  usersAdmin_getUserById: UserModel;
  users_getFullProfile: FullProfileModel;
  users_getMe: UserModel;
};


export type QueryAuth_ValidateResetTokenArgs = {
  token: Scalars['String']['input'];
};


export type QueryOrders_GetAllMyOrdersArgs = {
  userId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryOrders_GetOrderByIdArgs = {
  orderId: Scalars['String']['input'];
  userId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryOrders_GetOrderByReferenceArgs = {
  orderReference: Scalars['String']['input'];
  userId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryProductFamily_GetFamilyByIdArgs = {
  familyId: Scalars['String']['input'];
};


export type QueryProductVariants_GetAllVariantsForProductArgs = {
  productId: Scalars['String']['input'];
};


export type QueryProductVariants_GetVariantByIdArgs = {
  variantId: Scalars['String']['input'];
};


export type QueryProducts_GetProductByIdArgs = {
  productId: Scalars['String']['input'];
};


export type QueryRecipeDraftsAdmin_GetAllDraftsArgs = {
  input: RecipeDraftsQueryInput;
};


export type QueryRecipeDraftsAdmin_GetDraftByIdArgs = {
  recipeDraftId: Scalars['String']['input'];
};


export type QueryRecipeDrafts_GetDraftByIdArgs = {
  recipeDraftId: Scalars['String']['input'];
};


export type QueryRecipesAdmin_GetRecipeByIdArgs = {
  recipeId: Scalars['String']['input'];
};


export type QueryRecipes_GetAllRecipesArgs = {
  input: RecipesQueryInput;
};


export type QueryRecipes_GetRecipeBySlugArgs = {
  slug: Scalars['String']['input'];
};


export type QueryUsersAdmin_GetUserByEmailArgs = {
  email: Scalars['String']['input'];
};


export type QueryUsersAdmin_GetUserByIdArgs = {
  userId: Scalars['String']['input'];
};

export type RecipeDraftImageModel = {
  createdAt: Scalars['DateTime']['output'];
  imgBlobPath: Scalars['String']['output'];
  imgPosition: Scalars['Int']['output'];
  imgUrl: Scalars['String']['output'];
  recipeDraftImageId: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type RecipeDraftModel = {
  calories?: Maybe<Scalars['Int']['output']>;
  cookingTime?: Maybe<Scalars['Int']['output']>;
  createdAt: Scalars['DateTime']['output'];
  description: Scalars['String']['output'];
  difficulty: Difficulty;
  dishType: DishType;
  images: Array<RecipeDraftImageModel>;
  ingredients: Array<IngredientDraftModel>;
  nutritionFacts?: Maybe<NutritionFactDraftModel>;
  publishedRecipeId?: Maybe<Scalars['String']['output']>;
  recipeDraftId: Scalars['String']['output'];
  recipeSteps: Array<RecipeStepDraftModel>;
  reviewNote?: Maybe<Scalars['String']['output']>;
  reviewedAt?: Maybe<Scalars['DateTime']['output']>;
  reviewer?: Maybe<UserModel>;
  status: RecipeDraftStatus;
  tags: Array<Scalars['String']['output']>;
  title: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
  user?: Maybe<UserModel>;
  userId: Scalars['String']['output'];
};

export const RecipeDraftStatus = {
  Approved: 'APPROVED',
  Pending: 'PENDING',
  Rejected: 'REJECTED'
} as const;

export type RecipeDraftStatus = typeof RecipeDraftStatus[keyof typeof RecipeDraftStatus];
export type RecipeDraftsPaginationModel = {
  items: Array<AdminRecipeDraftModel>;
  limit: Scalars['Int']['output'];
  page: Scalars['Int']['output'];
  total: Scalars['Int']['output'];
  totalPages: Scalars['Int']['output'];
};

export type RecipeDraftsQueryInput = {
  limit?: Scalars['Int']['input'];
  page?: Scalars['Int']['input'];
  searchTerm?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<RecipeDraftStatus>;
};

export type RecipeImageInput = {
  imgBlobPath: Scalars['String']['input'];
  imgUrl: Scalars['String']['input'];
};

export type RecipeImageModel = {
  createdAt: Scalars['DateTime']['output'];
  imgBlobPath: Scalars['String']['output'];
  imgPosition: Scalars['Int']['output'];
  imgUrl: Scalars['String']['output'];
  recipeImageId: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type RecipeInShoppingListInput = {
  listId: Scalars['String']['input'];
  recipeId: Scalars['String']['input'];
};

export type RecipeModel = {
  calories?: Maybe<Scalars['Int']['output']>;
  comments?: Maybe<Array<CommentModel>>;
  cookingTime?: Maybe<Scalars['Int']['output']>;
  description: Scalars['String']['output'];
  difficulty: Difficulty;
  dishType: DishType;
  images: Array<RecipeImageModel>;
  ingredients: Array<IngredientModel>;
  ingredientsVersion: Scalars['Int']['output'];
  likesCount: Scalars['Int']['output'];
  nutritionFacts?: Maybe<NutritionFactsModel>;
  recipeId: Scalars['String']['output'];
  recipeSteps: Array<RecipeStepModel>;
  slug: Scalars['String']['output'];
  tags: Array<RecipeTagModel>;
  title: Scalars['String']['output'];
  user?: Maybe<UserModel>;
  userId: Scalars['String']['output'];
};

export const RecipeSort = {
  CookingTime: 'COOKING_TIME',
  New: 'NEW',
  Popular: 'POPULAR',
  Recommended: 'RECOMMENDED'
} as const;

export type RecipeSort = typeof RecipeSort[keyof typeof RecipeSort];
export type RecipeStepDraftImageModel = {
  createdAt: Scalars['DateTime']['output'];
  imgBlobPath: Scalars['String']['output'];
  imgUrl: Scalars['String']['output'];
  recipeStepDraftImageId: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type RecipeStepDraftModel = {
  content: Scalars['String']['output'];
  image?: Maybe<RecipeStepDraftImageModel>;
  recipeStepDraftId: Scalars['String']['output'];
  stepNumber: Scalars['Int']['output'];
  title?: Maybe<Scalars['String']['output']>;
};

export type RecipeStepImageModel = {
  createdAt: Scalars['DateTime']['output'];
  imgBlobPath: Scalars['String']['output'];
  imgUrl: Scalars['String']['output'];
  recipeStepImageId: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type RecipeStepModel = {
  content: Scalars['String']['output'];
  image?: Maybe<RecipeStepImageModel>;
  recipeId: Scalars['String']['output'];
  recipeStepId: Scalars['String']['output'];
  stepNumber: Scalars['Int']['output'];
  title?: Maybe<Scalars['String']['output']>;
};

export type RecipeTagModel = {
  tagId: Scalars['String']['output'];
  tagName: Scalars['String']['output'];
};

export const RecipeUnit = {
  Cloves: 'CLOVES',
  Gram: 'GRAM',
  Kilogram: 'KILOGRAM',
  Liter: 'LITER',
  Milliliter: 'MILLILITER',
  Piece: 'PIECE',
  Pinch: 'PINCH',
  Slice: 'SLICE',
  Stalk: 'STALK',
  Tablespoon: 'TABLESPOON',
  Teaspoon: 'TEASPOON'
} as const;

export type RecipeUnit = typeof RecipeUnit[keyof typeof RecipeUnit];
export type RecipesQueryInput = {
  difficulty?: InputMaybe<Difficulty>;
  dishType?: InputMaybe<DishType>;
  limit?: Scalars['Int']['input'];
  page?: Scalars['Int']['input'];
  searchTerm?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<RecipeSort>;
  tags?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type RegisterInput = {
  email: Scalars['String']['input'];
  firstName: Scalars['String']['input'];
  password: Scalars['String']['input'];
};

export type RejectRecipeDraftInput = {
  calories?: InputMaybe<Scalars['Int']['input']>;
  cookingTime?: InputMaybe<Scalars['Int']['input']>;
  description: Scalars['String']['input'];
  difficulty: Difficulty;
  dishType: DishType;
  images?: InputMaybe<Array<RecipeImageInput>>;
  nutritionFacts?: InputMaybe<NutritionFactsInput>;
  recipeSteps: Array<CreateRecipeStepInput>;
  reviewNote: Scalars['String']['input'];
  tags: Array<Scalars['String']['input']>;
  title: Scalars['String']['input'];
};

export type RemoveCartItemInput = {
  cartItemId: Scalars['String']['input'];
};

export type RequestEmailActionsInput = {
  email: Scalars['String']['input'];
};

export type ResetPasswordInput = {
  newPassword: Scalars['String']['input'];
  token: Scalars['String']['input'];
};

export type ResolveDraftIngredientInput = {
  ingredientNote?: InputMaybe<Scalars['String']['input']>;
  newProduct?: InputMaybe<CreateProductInput>;
  productId?: InputMaybe<Scalars['String']['input']>;
  quantity: Scalars['Decimal']['input'];
  recipeUnit: RecipeUnit;
};

export const Role = {
  Admin: 'ADMIN',
  User: 'USER'
} as const;

export type Role = typeof Role[keyof typeof Role];
export const SaleUnit = {
  Gram: 'GRAM',
  Kilogram: 'KILOGRAM',
  Liter: 'LITER',
  Milliliter: 'MILLILITER',
  Piece: 'PIECE'
} as const;

export type SaleUnit = typeof SaleUnit[keyof typeof SaleUnit];
export type ShoppingListItemForCartModel = {
  listItemId: Scalars['String']['output'];
  recipeUnit: RecipeUnit;
  requiredAmount: Scalars['Decimal']['output'];
};

export type ShoppingListItemModel = {
  listItemId: Scalars['String']['output'];
  product: ProductModel;
  recipeUnit: RecipeUnit;
  requiredAmount: Scalars['Decimal']['output'];
  sources: Array<ShoppingListItemSourceModel>;
};

export type ShoppingListItemSourceModel = {
  ingredientNote?: Maybe<Scalars['String']['output']>;
  ingredientsVersionUsed: Scalars['Int']['output'];
  quantity: Scalars['Decimal']['output'];
  recipe: RecipeModel;
  recipeId: Scalars['String']['output'];
  recipeUnit: RecipeUnit;
};

export type ShoppingListModel = {
  createdAt: Scalars['DateTime']['output'];
  hasOutdatedRecipes: Scalars['Boolean']['output'];
  listId: Scalars['String']['output'];
  listItems: Array<ShoppingListItemModel>;
  updatedAt: Scalars['DateTime']['output'];
};

export type ToggleLikeResponse = {
  isLiked: Scalars['Boolean']['output'];
};

export type UpdateAvatarInput = {
  avatarBlobPath: Scalars['String']['input'];
  avatarUrl: Scalars['String']['input'];
  expiresAt: Scalars['Int']['input'];
  uploadSignature: Scalars['String']['input'];
};

export type UpdateCartItemPurchaseInput = {
  cartItemId: Scalars['String']['input'];
  goodsCount?: InputMaybe<Scalars['Decimal']['input']>;
  productVariantId?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateIngredientInput = {
  ingredientId: Scalars['String']['input'];
  ingredientNote?: InputMaybe<Scalars['String']['input']>;
  quantity?: InputMaybe<Scalars['Decimal']['input']>;
  recipeUnit?: InputMaybe<RecipeUnit>;
};

export type UpdateProductFamilyInput = {
  familyName?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateProductInput = {
  culinaryForm?: InputMaybe<CulinaryForm>;
  familyId?: InputMaybe<Scalars['String']['input']>;
  iconUrl?: InputMaybe<Scalars['String']['input']>;
  productName?: InputMaybe<Scalars['String']['input']>;
  recipeUnit?: InputMaybe<RecipeUnit>;
  searchTerms?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type UpdateProductVariantInput = {
  label?: InputMaybe<Scalars['String']['input']>;
  price?: InputMaybe<Scalars['Decimal']['input']>;
  pricingAmount?: InputMaybe<Scalars['Decimal']['input']>;
  pricingUnit?: InputMaybe<SaleUnit>;
  variantNote?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateRecipeDraftInput = {
  calories?: InputMaybe<Scalars['Int']['input']>;
  cookingTime?: InputMaybe<Scalars['Int']['input']>;
  description: Scalars['String']['input'];
  difficulty: Difficulty;
  dishType: DishType;
  images?: InputMaybe<Array<RecipeImageInput>>;
  ingredients: Array<CreateIngredientDraftInput>;
  nutritionFacts?: InputMaybe<NutritionFactsInput>;
  recipeSteps: Array<CreateRecipeStepInput>;
  tags: Array<Scalars['String']['input']>;
  title: Scalars['String']['input'];
};

export type UpdateRecipeInput = {
  addIngredients?: InputMaybe<Array<CreateIngredientInput>>;
  addRecipeSteps?: InputMaybe<Array<CreateRecipeStepInput>>;
  calories?: InputMaybe<Scalars['Int']['input']>;
  cookingTime?: InputMaybe<Scalars['Int']['input']>;
  deleteIngredientIds?: InputMaybe<Array<Scalars['String']['input']>>;
  deleteStepIds?: InputMaybe<Array<Scalars['String']['input']>>;
  description?: InputMaybe<Scalars['String']['input']>;
  difficulty?: InputMaybe<Difficulty>;
  dishType?: InputMaybe<DishType>;
  images?: InputMaybe<Array<RecipeImageInput>>;
  nutritionFacts?: InputMaybe<NutritionFactsInput>;
  tags?: InputMaybe<Array<Scalars['String']['input']>>;
  title?: InputMaybe<Scalars['String']['input']>;
  updateIngredients?: InputMaybe<Array<UpdateIngredientInput>>;
  updateRecipeSteps?: InputMaybe<Array<UpdateRecipeStepInput>>;
};

export type UpdateRecipeStepInput = {
  content?: InputMaybe<Scalars['String']['input']>;
  image?: InputMaybe<RecipeImageInput>;
  recipeStepId: Scalars['String']['input'];
  title?: InputMaybe<Scalars['String']['input']>;
};

export type UserModel = {
  avatarBlobPath?: Maybe<Scalars['String']['output']>;
  avatarUrl?: Maybe<Scalars['String']['output']>;
  email: Scalars['String']['output'];
  firstName: Scalars['String']['output'];
  role: Role;
  userId: Scalars['String']['output'];
  verificationToken?: Maybe<Scalars['String']['output']>;
};

export type UserProfileModel = {
  bio?: Maybe<Scalars['String']['output']>;
  birthYear?: Maybe<Scalars['Int']['output']>;
  fullName?: Maybe<Scalars['String']['output']>;
  gender?: Maybe<Gender>;
};

export type UserProfileUpdateInput = {
  bio?: InputMaybe<Scalars['String']['input']>;
  birthYear?: InputMaybe<Scalars['Int']['input']>;
  fullName?: InputMaybe<Scalars['String']['input']>;
  gender?: InputMaybe<Gender>;
};

export type UserUpdateInput = {
  firstName?: InputMaybe<Scalars['String']['input']>;
};

export type GetNewTokensQueryVariables = Exact<{ [key: string]: never; }>;


export type GetNewTokensQuery = { newTokens: { user: { userId: string } } };

export type LoginMutationVariables = Exact<{
  data: LoginInput;
}>;


export type LoginMutation = { login: { user: { userId: string, email: string, firstName: string, role: Role, avatarUrl?: string | null, verificationToken?: string | null } } };

export type LogoutMutationVariables = Exact<{ [key: string]: never; }>;


export type LogoutMutation = { logout: boolean };

export type RegisterMutationVariables = Exact<{
  data: RegisterInput;
}>;


export type RegisterMutation = { register: { user: { userId: string, email: string, firstName: string, role: Role, avatarUrl?: string | null, verificationToken?: string | null } } };

export type RequestPasswordResetMutationVariables = Exact<{
  data: RequestEmailActionsInput;
}>;


export type RequestPasswordResetMutation = { requestPasswordReset?: string | null };

export type RequestVerificationEmailMutationVariables = Exact<{
  data: RequestEmailActionsInput;
}>;


export type RequestVerificationEmailMutation = { resendVerification?: string | null };

export type ResetPasswordMutationVariables = Exact<{
  data: ResetPasswordInput;
}>;


export type ResetPasswordMutation = { resetPassword: boolean };

export type ValidateResetTokenQueryVariables = Exact<{
  token: Scalars['String']['input'];
}>;


export type ValidateResetTokenQuery = { validateResetToken: boolean };

export type VerifyEmailMutationVariables = Exact<{
  token: Scalars['String']['input'];
}>;


export type VerifyEmailMutation = { verifyEmail: { user: { userId: string, email: string, firstName: string, role: Role, avatarUrl?: string | null, verificationToken?: string | null } } };

export type ChangePasswordMutationVariables = Exact<{
  data: ChangePasswordInput;
}>;


export type ChangePasswordMutation = { changePassword: { userId: string, email: string, firstName: string, role: Role, avatarUrl?: string | null, avatarBlobPath?: string | null, verificationToken?: string | null } };

export type GetFullProfileQueryVariables = Exact<{ [key: string]: never; }>;


export type GetFullProfileQuery = { fullProfile: { fitnessProfile?: { activityLevel?: ActivityLevel | null, nutritionGoal?: NutritionGoal | null, currentWeight?: any | null, targetWeight?: any | null, armCm?: number | null, chestCm?: number | null, heightCm?: number | null, thighCm?: number | null, waistCm?: number | null, updatedAt: any } | null, userProfile?: { fullName?: string | null, gender?: Gender | null, birthYear?: number | null, bio?: string | null } | null } };

export type MeQueryVariables = Exact<{ [key: string]: never; }>;


export type MeQuery = { me: { userId: string, email: string, firstName: string, role: Role, avatarUrl?: string | null, avatarBlobPath?: string | null, verificationToken?: string | null } };

export type UpdateFullProfileMutationVariables = Exact<{
  data: FullProfileUpdateInput;
}>;


export type UpdateFullProfileMutation = { updateFullProfile: { fitnessProfile?: { activityLevel?: ActivityLevel | null, nutritionGoal?: NutritionGoal | null, currentWeight?: any | null, targetWeight?: any | null, armCm?: number | null, chestCm?: number | null, heightCm?: number | null, thighCm?: number | null, waistCm?: number | null, updatedAt: any } | null, userProfile?: { fullName?: string | null, gender?: Gender | null, birthYear?: number | null, bio?: string | null } | null } };

export type UpdateMeMutationVariables = Exact<{
  data: UserUpdateInput;
}>;


export type UpdateMeMutation = { updateMe: { userId: string, email: string, firstName: string, role: Role, avatarUrl?: string | null, avatarBlobPath?: string | null, verificationToken?: string | null } };

export type GetAllRecipesQueryVariables = Exact<{
  input: RecipesQueryInput;
}>;


export type GetAllRecipesQuery = { allRecipes: Array<{ calories?: number | null, cookingTime?: number | null, description: string, difficulty: Difficulty, dishType: DishType, ingredientsVersion: number, likesCount: number, recipeId: string, slug: string, title: string, userId: string, user?: { avatarUrl?: string | null, firstName: string } | null }> };


export const GetNewTokensDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetNewTokens"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"newTokens"},"name":{"kind":"Name","value":"auth_newTokens"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"user"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}}]}}]}}]}}]} as unknown as DocumentNode<GetNewTokensQuery, GetNewTokensQueryVariables>;
export const LoginDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"Login"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"LoginInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"login"},"name":{"kind":"Name","value":"auth_login"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"user"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}},{"kind":"Field","name":{"kind":"Name","value":"verificationToken"}}]}}]}}]}}]} as unknown as DocumentNode<LoginMutation, LoginMutationVariables>;
export const LogoutDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"Logout"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"logout"},"name":{"kind":"Name","value":"auth_logout"}}]}}]} as unknown as DocumentNode<LogoutMutation, LogoutMutationVariables>;
export const RegisterDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"Register"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"RegisterInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"register"},"name":{"kind":"Name","value":"auth_register"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"user"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}},{"kind":"Field","name":{"kind":"Name","value":"verificationToken"}}]}}]}}]}}]} as unknown as DocumentNode<RegisterMutation, RegisterMutationVariables>;
export const RequestPasswordResetDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RequestPasswordReset"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"RequestEmailActionsInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"requestPasswordReset"},"name":{"kind":"Name","value":"auth_requestPasswordReset"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}]}]}}]} as unknown as DocumentNode<RequestPasswordResetMutation, RequestPasswordResetMutationVariables>;
export const RequestVerificationEmailDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RequestVerificationEmail"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"RequestEmailActionsInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"resendVerification"},"name":{"kind":"Name","value":"auth_resendVerification"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}]}]}}]} as unknown as DocumentNode<RequestVerificationEmailMutation, RequestVerificationEmailMutationVariables>;
export const ResetPasswordDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ResetPassword"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ResetPasswordInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"resetPassword"},"name":{"kind":"Name","value":"auth_resetPassword"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}]}]}}]} as unknown as DocumentNode<ResetPasswordMutation, ResetPasswordMutationVariables>;
export const ValidateResetTokenDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ValidateResetToken"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"token"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"validateResetToken"},"name":{"kind":"Name","value":"auth_validateResetToken"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"token"},"value":{"kind":"Variable","name":{"kind":"Name","value":"token"}}}]}]}}]} as unknown as DocumentNode<ValidateResetTokenQuery, ValidateResetTokenQueryVariables>;
export const VerifyEmailDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"VerifyEmail"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"token"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"verifyEmail"},"name":{"kind":"Name","value":"auth_verifyEmail"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"token"},"value":{"kind":"Variable","name":{"kind":"Name","value":"token"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"user"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}},{"kind":"Field","name":{"kind":"Name","value":"verificationToken"}}]}}]}}]}}]} as unknown as DocumentNode<VerifyEmailMutation, VerifyEmailMutationVariables>;
export const ChangePasswordDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ChangePassword"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ChangePasswordInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"changePassword"},"name":{"kind":"Name","value":"auth_changePassword"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}},{"kind":"Field","name":{"kind":"Name","value":"avatarBlobPath"}},{"kind":"Field","name":{"kind":"Name","value":"verificationToken"}}]}}]}}]} as unknown as DocumentNode<ChangePasswordMutation, ChangePasswordMutationVariables>;
export const GetFullProfileDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetFullProfile"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"fullProfile"},"name":{"kind":"Name","value":"users_getFullProfile"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fitnessProfile"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"activityLevel"}},{"kind":"Field","name":{"kind":"Name","value":"nutritionGoal"}},{"kind":"Field","name":{"kind":"Name","value":"currentWeight"}},{"kind":"Field","name":{"kind":"Name","value":"targetWeight"}},{"kind":"Field","name":{"kind":"Name","value":"armCm"}},{"kind":"Field","name":{"kind":"Name","value":"chestCm"}},{"kind":"Field","name":{"kind":"Name","value":"heightCm"}},{"kind":"Field","name":{"kind":"Name","value":"thighCm"}},{"kind":"Field","name":{"kind":"Name","value":"waistCm"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}}]}},{"kind":"Field","name":{"kind":"Name","value":"userProfile"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fullName"}},{"kind":"Field","name":{"kind":"Name","value":"gender"}},{"kind":"Field","name":{"kind":"Name","value":"birthYear"}},{"kind":"Field","name":{"kind":"Name","value":"bio"}}]}}]}}]}}]} as unknown as DocumentNode<GetFullProfileQuery, GetFullProfileQueryVariables>;
export const MeDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Me"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"me"},"name":{"kind":"Name","value":"users_getMe"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}},{"kind":"Field","name":{"kind":"Name","value":"avatarBlobPath"}},{"kind":"Field","name":{"kind":"Name","value":"verificationToken"}}]}}]}}]} as unknown as DocumentNode<MeQuery, MeQueryVariables>;
export const UpdateFullProfileDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateFullProfile"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"FullProfileUpdateInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"updateFullProfile"},"name":{"kind":"Name","value":"users_updateFullProfile"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fitnessProfile"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"activityLevel"}},{"kind":"Field","name":{"kind":"Name","value":"nutritionGoal"}},{"kind":"Field","name":{"kind":"Name","value":"currentWeight"}},{"kind":"Field","name":{"kind":"Name","value":"targetWeight"}},{"kind":"Field","name":{"kind":"Name","value":"armCm"}},{"kind":"Field","name":{"kind":"Name","value":"chestCm"}},{"kind":"Field","name":{"kind":"Name","value":"heightCm"}},{"kind":"Field","name":{"kind":"Name","value":"thighCm"}},{"kind":"Field","name":{"kind":"Name","value":"waistCm"}},{"kind":"Field","name":{"kind":"Name","value":"updatedAt"}}]}},{"kind":"Field","name":{"kind":"Name","value":"userProfile"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"fullName"}},{"kind":"Field","name":{"kind":"Name","value":"gender"}},{"kind":"Field","name":{"kind":"Name","value":"birthYear"}},{"kind":"Field","name":{"kind":"Name","value":"bio"}}]}}]}}]}}]} as unknown as DocumentNode<UpdateFullProfileMutation, UpdateFullProfileMutationVariables>;
export const UpdateMeDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpdateMe"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UserUpdateInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"updateMe"},"name":{"kind":"Name","value":"users_updateMe"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"role"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}},{"kind":"Field","name":{"kind":"Name","value":"avatarBlobPath"}},{"kind":"Field","name":{"kind":"Name","value":"verificationToken"}}]}}]}}]} as unknown as DocumentNode<UpdateMeMutation, UpdateMeMutationVariables>;
export const GetAllRecipesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetAllRecipes"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"RecipesQueryInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"allRecipes"},"name":{"kind":"Name","value":"recipes_getAllRecipes"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"calories"}},{"kind":"Field","name":{"kind":"Name","value":"cookingTime"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"difficulty"}},{"kind":"Field","name":{"kind":"Name","value":"dishType"}},{"kind":"Field","name":{"kind":"Name","value":"ingredientsVersion"}},{"kind":"Field","name":{"kind":"Name","value":"likesCount"}},{"kind":"Field","name":{"kind":"Name","value":"recipeId"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"userId"}},{"kind":"Field","name":{"kind":"Name","value":"user"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}}]}}]}}]}}]} as unknown as DocumentNode<GetAllRecipesQuery, GetAllRecipesQueryVariables>;