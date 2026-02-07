import { v4 as uuidv4 } from "uuid";
import { writeFileSync } from "fs";
import {
  sorting,
  wishlist,
  wishlistItem,
  wishlistItemCreateInput,
  wishlistSummary,
} from "./types";

const wishList: wishlistItem[] = [
  {
    id: "c30e81b0-c4a0-42ac-b63b-987cf2a02511",
    name: "Testing product A",
    price: 9.99,
    stock: 10,
    store: "Testing store A",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "2567b598-fee2-4bb0-91d4-c0a4c1d21d8f",
    name: "Testing product B",
    price: 19.99,
    stock: 5,
    store: "Testing store A",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "1311b340-12c7-4394-a0e4-2ffed07c4232",
    name: "Testing product C",
    price: 29.99,
    stock: 0,
    store: "Testing store A",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export class WishlistService {
  static getWishlist(
    filter: string,
    offset: null | number,
    count: null | number,
    sort: null | sorting,
  ): wishlist {
    let resultArray = [...wishList];
    if (filter !== "") {
      resultArray = resultArray.filter(
        (item) => item.name.indexOf(filter) >= 0,
      );
    }

    if (sort) {
      resultArray = resultArray.sort((a, b) =>
        sort == "ASC" ? a.price - b.price : b.price - a.price,
      );
    }

    if (count || offset) {
      const start = offset || 0;
      if (count) {
        resultArray = resultArray.splice(start, count);
      } else {
        resultArray = resultArray.splice(start);
      }
    }

    return {
      items: resultArray,
    };
  }

  static createWishlistItem(
    input: wishlistItemCreateInput,
  ): wishlistItem | null {
    const item = {
      id: uuidv4(),
      name: input.name,
      price: input.price,
      stock: input.stock || 0,
      store: input.store,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    wishList.push(item);
    return item;
  }

  static updateWishlistItem(
    itemId: string,
    input: wishlistItemCreateInput,
  ): wishlistItem | null {
    const index = wishList.findIndex((item) => item.id === itemId);
    if (index >= 0) {
      const item = wishList[index];
      item.name = input.name;
      item.price = input.price;
      item.stock = input.stock || 0;
      item.store = input.store;
      item.updatedAt = new Date().toISOString();
      return item;
    }
    return null;
  }

  static deleteWishlistItem(itemId: string): string | null {
    const index = wishList.findIndex((item) => item.id === itemId);
    if (index >= 0) {
      wishList.splice(index, 1);
      return itemId;
    }
    return null;
  }

  static populateWishlist(items: number): void {
    for (let i = 0; i < items; i++) {
      this.createWishlistItem({
        name: `seed item ${i}`,
        price: Math.floor(Math.random() * 10000) / 100,
        store: `seed store ${i}`,
        stock: Math.floor(Math.random() * 100),
      });
    }
  }

  static getWishlistSummary(): wishlistSummary {
    const summary = {
      mostExpensiveItem: "",
      averagePrice: 0,
      totalCost: 0,
      itemNumber: 0,
    };

    if (wishList.length === 0) {
      return summary;
    }
    let mostExpensivePrice = 0;

    summary.itemNumber = wishList.length;

    for (let item of wishList) {
      if (item.price > mostExpensivePrice) {
        mostExpensivePrice = item.price;
        summary.mostExpensiveItem = item.name;
      }
      summary.totalCost += item.price;
    }

    summary.averagePrice =
      Math.round((summary.totalCost / summary.itemNumber) * 100) / 100;

    return summary;
  }

  static generateCSV(): string {
    let csv = "Id,Name,Price,Stock,Store,CreatedAt,UpdatedAt";
    for (let item of wishList) {
      csv +=
        "\n" +
        item.id +
        "," +
        item.name +
        "," +
        item.price.toFixed(2) +
        "," +
        item.stock.toString() +
        "," +
        item.store +
        "," +
        item.createdAt +
        "," +
        item.updatedAt;
    }
    writeFileSync("wishlist.csv", csv);
    return "CSV successfully generated";
  }
}
