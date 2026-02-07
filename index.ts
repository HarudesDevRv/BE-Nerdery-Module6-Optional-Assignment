import { buildSchema } from "graphql";
import { createHandler } from "graphql-http/lib/use/express";
import express from "express";
import { ruruHTML } from "ruru/server";
import { readFileSync } from "fs";
import {
  deleteItemPayload,
  getWishlistParams,
  itemPayload,
  wishlist,
  wishlistItemCreateInput,
} from "./types";
import { WishlistService } from "./wishListService";

const typedefs = readFileSync("schema.gql", "utf-8");

const schema = buildSchema(typedefs);

const root = {
  async getWishlist(args: getWishlistParams): Promise<wishlist> {
    const wishList = WishlistService.getWishlist(
      args.filter,
      args.offset,
      args.count,
      args.sort,
    );
    return wishList;
  },

  async createItem(args: {
    input: wishlistItemCreateInput;
  }): Promise<itemPayload> {
    const input = args.input;
    const item = WishlistService.createWishlistItem(input);
    return { item, errors: [] };
  },

  async updateItem(args: {
    itemId: string;
    input: wishlistItemCreateInput;
  }): Promise<itemPayload> {
    const input = args.input;
    const payload: itemPayload = {
      item: null,
      errors: null,
    };
    try {
      payload.item = WishlistService.updateWishlistItem(args.itemId, input);
    } catch (error) {
      if (error instanceof Error) {
        payload.errors = [error.message];
      }
    }
    return payload;
  },

  async deleteItem(args: { itemId: string }): Promise<deleteItemPayload> {
    const payload: deleteItemPayload = {
      errors: null,
      id: null,
    };
    try {
      const id = WishlistService.deleteWishlistItem(args.itemId);
      payload.id = id;
    } catch (error) {
      if (error instanceof Error) {
        payload.errors = [error.message];
      }
    }
    return payload;
  },

  async generateRandomWishlist(args: { itemNumber: number }) {
    WishlistService.populateWishlist(args.itemNumber);
    return "Database populated successfully";
  },

  async getSummary() {
    return WishlistService.getWishlistSummary();
  },

  async getCSV() {
    return WishlistService.generateCSV();
  },
};

const app = express();

app.all(
  "/graphql",
  createHandler({
    schema: schema,
    rootValue: root,
  }),
);

app.get("/", (_req, res) => {
  res.type("html");
  res.end(ruruHTML({ endpoint: "/graphql" }));
});

app.listen(4000);
console.log("Running a GraphQL API server at http://localhost:4000/graphql");
console.log("You can interact with the wishlist at http://localhost:4000");
