import { Collection } from "mongodb";

export interface Hotels {
  name : string,
  city : string,
  totalRooms : number,
  availableRooms : number  
}

interface Hotel {
  name : string, city : string, totalRooms : number
}

export class SearchHotelsRepo {
  #hotels : Collection<Hotels>;

  constructor(hotels : Collection<Hotels>) {
    this.#hotels = hotels;
  }

  async searchHotel(searchedcity : string) {
    const hotel = this.#hotels.find({city : searchedcity})
    return await hotel.toArray();
  }

  createHotel(hotel : Hotel) {
    const newHotel = {...hotel, availableRooms : hotel.totalRooms };
    this.#hotels.insertOne(newHotel);

    return {success : true};
  }
}