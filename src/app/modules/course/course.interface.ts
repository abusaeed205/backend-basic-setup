import { Types } from "mongoose";

export default interface Course {
  id: string;
  title: string;
  category: Types.ObjectId; // ref: "Category"
  description: string;
  price: number;
  offerPrice: number;
  rating: number;
  totalRatings: number;
  instructor: Types.ObjectId; // ref: "Instructor"
  thumbnail: string;
  lectures: number;
  duration: string;
  projectCount: number;
  studentsEnrolled: number;
  lessons: Types.ObjectId[]; // ref: "Lesson"
  resources: string[];
  overview: string;
  curriculum: string[];
  software: string[];
  createdAt: Date;
}
