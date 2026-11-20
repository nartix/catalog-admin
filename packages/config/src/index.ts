export const repositoryConfigPackages = {
  eslint: "@catalog-admin/eslint-config",
  typescript: "@catalog-admin/typescript-config",
} as const;

export type RepositoryConfigProvider = keyof typeof repositoryConfigPackages;

export type RepositoryConfigPackageName =
  (typeof repositoryConfigPackages)[RepositoryConfigProvider];
