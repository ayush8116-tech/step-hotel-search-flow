import { createApp } from "./src/app.ts";
import {MongoClient} from "mongodb";
import { Hotels, SearchHotelsRepo } from "./src/services/searchHotelRepo.ts";

const client = new MongoClient("mongodb://localhost:27017");
const db = client.db("hotel-search-db");

const hotels = db.collection<Hotels>("hotel-collection");
const searchService = new SearchHotelsRepo(hotels);

const main = () => {
  const app = createApp(searchService);
  Deno.serve(app.fetch, { port : 8000 });
}

main();