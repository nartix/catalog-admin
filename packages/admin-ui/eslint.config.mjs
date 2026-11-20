import { config } from "@catalog-admin/eslint-config/react-internal";

/** @type {import("eslint").Linter.Config} */
export default [{ ignores: ["storybook-static/**"] }, ...config];
