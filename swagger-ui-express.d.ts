declare module "swagger-ui-express" {
  import type { RequestHandler } from "express";

  export function serve(): RequestHandler;
  export function setup(document: object, options?: object): RequestHandler;
}
