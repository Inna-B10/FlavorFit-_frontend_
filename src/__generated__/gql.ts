/* eslint-disable */
import * as types from './graphql';
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "query GetNewTokens {\n  newTokens: auth_newTokens {\n    user {\n      userId\n    }\n  }\n}": typeof types.GetNewTokensDocument,
    "mutation Login($data: LoginInput!) {\n  login: auth_login(data: $data) {\n    user {\n      userId\n      email\n      firstName\n      role\n      avatarUrl\n      verificationToken\n    }\n  }\n}": typeof types.LoginDocument,
    "mutation Logout {\n  logout: auth_logout\n}": typeof types.LogoutDocument,
    "mutation Register($data: RegisterInput!) {\n  register: auth_register(data: $data) {\n    user {\n      userId\n      email\n      firstName\n      role\n      avatarUrl\n      verificationToken\n    }\n  }\n}": typeof types.RegisterDocument,
    "mutation RequestPasswordReset($data: RequestEmailActionsInput!) {\n  requestPasswordReset: auth_requestPasswordReset(data: $data)\n}": typeof types.RequestPasswordResetDocument,
    "mutation RequestVerificationEmail($data: RequestEmailActionsInput!) {\n  resendVerification: auth_resendVerification(data: $data)\n}": typeof types.RequestVerificationEmailDocument,
    "mutation ResetPassword($data: ResetPasswordInput!) {\n  resetPassword: auth_resetPassword(data: $data)\n}": typeof types.ResetPasswordDocument,
    "query ValidateResetToken($token: String!) {\n  validateResetToken: auth_validateResetToken(token: $token)\n}": typeof types.ValidateResetTokenDocument,
    "mutation VerifyEmail($token: String!) {\n  verifyEmail: auth_verifyEmail(token: $token) {\n    user {\n      userId\n      email\n      firstName\n      role\n      avatarUrl\n      verificationToken\n    }\n  }\n}": typeof types.VerifyEmailDocument,
    "mutation ChangePassword($data: ChangePasswordInput!) {\n  changePassword: auth_changePassword(data: $data) {\n    userId\n    email\n    firstName\n    role\n    avatarUrl\n    avatarBlobPath\n    verificationToken\n  }\n}": typeof types.ChangePasswordDocument,
    "query GetFullProfile {\n  fullProfile: users_getFullProfile {\n    fitnessProfile {\n      activityLevel\n      nutritionGoal\n      currentWeight\n      targetWeight\n      armCm\n      chestCm\n      heightCm\n      thighCm\n      waistCm\n      updatedAt\n    }\n    userProfile {\n      fullName\n      gender\n      birthYear\n      bio\n    }\n  }\n}": typeof types.GetFullProfileDocument,
    "query Me {\n  me: users_getMe {\n    userId\n    email\n    firstName\n    role\n    avatarUrl\n    avatarBlobPath\n    verificationToken\n  }\n}": typeof types.MeDocument,
    "mutation UpdateFullProfile($data: FullProfileUpdateInput!) {\n  updateFullProfile: users_updateFullProfile(data: $data) {\n    fitnessProfile {\n      activityLevel\n      nutritionGoal\n      currentWeight\n      targetWeight\n      armCm\n      chestCm\n      heightCm\n      thighCm\n      waistCm\n      updatedAt\n    }\n    userProfile {\n      fullName\n      gender\n      birthYear\n      bio\n    }\n  }\n}": typeof types.UpdateFullProfileDocument,
    "mutation UpdateMe($data: UserUpdateInput!) {\n  updateMe: users_updateMe(data: $data) {\n    userId\n    email\n    firstName\n    role\n    avatarUrl\n    avatarBlobPath\n    verificationToken\n  }\n}": typeof types.UpdateMeDocument,
    "query GetAllRecipes($input: RecipesQueryInput!) {\n  allRecipes: recipes_getAllRecipes(input: $input) {\n    calories\n    cookingTime\n    description\n    difficulty\n    dishType\n    ingredientsVersion\n    likesCount\n    recipeId\n    slug\n    title\n    userId\n    user {\n      avatarUrl\n      firstName\n    }\n  }\n}": typeof types.GetAllRecipesDocument,
};
const documents: Documents = {
    "query GetNewTokens {\n  newTokens: auth_newTokens {\n    user {\n      userId\n    }\n  }\n}": types.GetNewTokensDocument,
    "mutation Login($data: LoginInput!) {\n  login: auth_login(data: $data) {\n    user {\n      userId\n      email\n      firstName\n      role\n      avatarUrl\n      verificationToken\n    }\n  }\n}": types.LoginDocument,
    "mutation Logout {\n  logout: auth_logout\n}": types.LogoutDocument,
    "mutation Register($data: RegisterInput!) {\n  register: auth_register(data: $data) {\n    user {\n      userId\n      email\n      firstName\n      role\n      avatarUrl\n      verificationToken\n    }\n  }\n}": types.RegisterDocument,
    "mutation RequestPasswordReset($data: RequestEmailActionsInput!) {\n  requestPasswordReset: auth_requestPasswordReset(data: $data)\n}": types.RequestPasswordResetDocument,
    "mutation RequestVerificationEmail($data: RequestEmailActionsInput!) {\n  resendVerification: auth_resendVerification(data: $data)\n}": types.RequestVerificationEmailDocument,
    "mutation ResetPassword($data: ResetPasswordInput!) {\n  resetPassword: auth_resetPassword(data: $data)\n}": types.ResetPasswordDocument,
    "query ValidateResetToken($token: String!) {\n  validateResetToken: auth_validateResetToken(token: $token)\n}": types.ValidateResetTokenDocument,
    "mutation VerifyEmail($token: String!) {\n  verifyEmail: auth_verifyEmail(token: $token) {\n    user {\n      userId\n      email\n      firstName\n      role\n      avatarUrl\n      verificationToken\n    }\n  }\n}": types.VerifyEmailDocument,
    "mutation ChangePassword($data: ChangePasswordInput!) {\n  changePassword: auth_changePassword(data: $data) {\n    userId\n    email\n    firstName\n    role\n    avatarUrl\n    avatarBlobPath\n    verificationToken\n  }\n}": types.ChangePasswordDocument,
    "query GetFullProfile {\n  fullProfile: users_getFullProfile {\n    fitnessProfile {\n      activityLevel\n      nutritionGoal\n      currentWeight\n      targetWeight\n      armCm\n      chestCm\n      heightCm\n      thighCm\n      waistCm\n      updatedAt\n    }\n    userProfile {\n      fullName\n      gender\n      birthYear\n      bio\n    }\n  }\n}": types.GetFullProfileDocument,
    "query Me {\n  me: users_getMe {\n    userId\n    email\n    firstName\n    role\n    avatarUrl\n    avatarBlobPath\n    verificationToken\n  }\n}": types.MeDocument,
    "mutation UpdateFullProfile($data: FullProfileUpdateInput!) {\n  updateFullProfile: users_updateFullProfile(data: $data) {\n    fitnessProfile {\n      activityLevel\n      nutritionGoal\n      currentWeight\n      targetWeight\n      armCm\n      chestCm\n      heightCm\n      thighCm\n      waistCm\n      updatedAt\n    }\n    userProfile {\n      fullName\n      gender\n      birthYear\n      bio\n    }\n  }\n}": types.UpdateFullProfileDocument,
    "mutation UpdateMe($data: UserUpdateInput!) {\n  updateMe: users_updateMe(data: $data) {\n    userId\n    email\n    firstName\n    role\n    avatarUrl\n    avatarBlobPath\n    verificationToken\n  }\n}": types.UpdateMeDocument,
    "query GetAllRecipes($input: RecipesQueryInput!) {\n  allRecipes: recipes_getAllRecipes(input: $input) {\n    calories\n    cookingTime\n    description\n    difficulty\n    dishType\n    ingredientsVersion\n    likesCount\n    recipeId\n    slug\n    title\n    userId\n    user {\n      avatarUrl\n      firstName\n    }\n  }\n}": types.GetAllRecipesDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "query GetNewTokens {\n  newTokens: auth_newTokens {\n    user {\n      userId\n    }\n  }\n}"): (typeof documents)["query GetNewTokens {\n  newTokens: auth_newTokens {\n    user {\n      userId\n    }\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation Login($data: LoginInput!) {\n  login: auth_login(data: $data) {\n    user {\n      userId\n      email\n      firstName\n      role\n      avatarUrl\n      verificationToken\n    }\n  }\n}"): (typeof documents)["mutation Login($data: LoginInput!) {\n  login: auth_login(data: $data) {\n    user {\n      userId\n      email\n      firstName\n      role\n      avatarUrl\n      verificationToken\n    }\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation Logout {\n  logout: auth_logout\n}"): (typeof documents)["mutation Logout {\n  logout: auth_logout\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation Register($data: RegisterInput!) {\n  register: auth_register(data: $data) {\n    user {\n      userId\n      email\n      firstName\n      role\n      avatarUrl\n      verificationToken\n    }\n  }\n}"): (typeof documents)["mutation Register($data: RegisterInput!) {\n  register: auth_register(data: $data) {\n    user {\n      userId\n      email\n      firstName\n      role\n      avatarUrl\n      verificationToken\n    }\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation RequestPasswordReset($data: RequestEmailActionsInput!) {\n  requestPasswordReset: auth_requestPasswordReset(data: $data)\n}"): (typeof documents)["mutation RequestPasswordReset($data: RequestEmailActionsInput!) {\n  requestPasswordReset: auth_requestPasswordReset(data: $data)\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation RequestVerificationEmail($data: RequestEmailActionsInput!) {\n  resendVerification: auth_resendVerification(data: $data)\n}"): (typeof documents)["mutation RequestVerificationEmail($data: RequestEmailActionsInput!) {\n  resendVerification: auth_resendVerification(data: $data)\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation ResetPassword($data: ResetPasswordInput!) {\n  resetPassword: auth_resetPassword(data: $data)\n}"): (typeof documents)["mutation ResetPassword($data: ResetPasswordInput!) {\n  resetPassword: auth_resetPassword(data: $data)\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "query ValidateResetToken($token: String!) {\n  validateResetToken: auth_validateResetToken(token: $token)\n}"): (typeof documents)["query ValidateResetToken($token: String!) {\n  validateResetToken: auth_validateResetToken(token: $token)\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation VerifyEmail($token: String!) {\n  verifyEmail: auth_verifyEmail(token: $token) {\n    user {\n      userId\n      email\n      firstName\n      role\n      avatarUrl\n      verificationToken\n    }\n  }\n}"): (typeof documents)["mutation VerifyEmail($token: String!) {\n  verifyEmail: auth_verifyEmail(token: $token) {\n    user {\n      userId\n      email\n      firstName\n      role\n      avatarUrl\n      verificationToken\n    }\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation ChangePassword($data: ChangePasswordInput!) {\n  changePassword: auth_changePassword(data: $data) {\n    userId\n    email\n    firstName\n    role\n    avatarUrl\n    avatarBlobPath\n    verificationToken\n  }\n}"): (typeof documents)["mutation ChangePassword($data: ChangePasswordInput!) {\n  changePassword: auth_changePassword(data: $data) {\n    userId\n    email\n    firstName\n    role\n    avatarUrl\n    avatarBlobPath\n    verificationToken\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "query GetFullProfile {\n  fullProfile: users_getFullProfile {\n    fitnessProfile {\n      activityLevel\n      nutritionGoal\n      currentWeight\n      targetWeight\n      armCm\n      chestCm\n      heightCm\n      thighCm\n      waistCm\n      updatedAt\n    }\n    userProfile {\n      fullName\n      gender\n      birthYear\n      bio\n    }\n  }\n}"): (typeof documents)["query GetFullProfile {\n  fullProfile: users_getFullProfile {\n    fitnessProfile {\n      activityLevel\n      nutritionGoal\n      currentWeight\n      targetWeight\n      armCm\n      chestCm\n      heightCm\n      thighCm\n      waistCm\n      updatedAt\n    }\n    userProfile {\n      fullName\n      gender\n      birthYear\n      bio\n    }\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "query Me {\n  me: users_getMe {\n    userId\n    email\n    firstName\n    role\n    avatarUrl\n    avatarBlobPath\n    verificationToken\n  }\n}"): (typeof documents)["query Me {\n  me: users_getMe {\n    userId\n    email\n    firstName\n    role\n    avatarUrl\n    avatarBlobPath\n    verificationToken\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation UpdateFullProfile($data: FullProfileUpdateInput!) {\n  updateFullProfile: users_updateFullProfile(data: $data) {\n    fitnessProfile {\n      activityLevel\n      nutritionGoal\n      currentWeight\n      targetWeight\n      armCm\n      chestCm\n      heightCm\n      thighCm\n      waistCm\n      updatedAt\n    }\n    userProfile {\n      fullName\n      gender\n      birthYear\n      bio\n    }\n  }\n}"): (typeof documents)["mutation UpdateFullProfile($data: FullProfileUpdateInput!) {\n  updateFullProfile: users_updateFullProfile(data: $data) {\n    fitnessProfile {\n      activityLevel\n      nutritionGoal\n      currentWeight\n      targetWeight\n      armCm\n      chestCm\n      heightCm\n      thighCm\n      waistCm\n      updatedAt\n    }\n    userProfile {\n      fullName\n      gender\n      birthYear\n      bio\n    }\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation UpdateMe($data: UserUpdateInput!) {\n  updateMe: users_updateMe(data: $data) {\n    userId\n    email\n    firstName\n    role\n    avatarUrl\n    avatarBlobPath\n    verificationToken\n  }\n}"): (typeof documents)["mutation UpdateMe($data: UserUpdateInput!) {\n  updateMe: users_updateMe(data: $data) {\n    userId\n    email\n    firstName\n    role\n    avatarUrl\n    avatarBlobPath\n    verificationToken\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "query GetAllRecipes($input: RecipesQueryInput!) {\n  allRecipes: recipes_getAllRecipes(input: $input) {\n    calories\n    cookingTime\n    description\n    difficulty\n    dishType\n    ingredientsVersion\n    likesCount\n    recipeId\n    slug\n    title\n    userId\n    user {\n      avatarUrl\n      firstName\n    }\n  }\n}"): (typeof documents)["query GetAllRecipes($input: RecipesQueryInput!) {\n  allRecipes: recipes_getAllRecipes(input: $input) {\n    calories\n    cookingTime\n    description\n    difficulty\n    dishType\n    ingredientsVersion\n    likesCount\n    recipeId\n    slug\n    title\n    userId\n    user {\n      avatarUrl\n      firstName\n    }\n  }\n}"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;