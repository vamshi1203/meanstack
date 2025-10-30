import * as mongodb from "mongodb";

export interface Employee {
    id:number | string;
    name: string;
    position: string;
    department: string;
    level: "junior" | "mid" | "senior";
    _id?: mongodb.ObjectId;
}

