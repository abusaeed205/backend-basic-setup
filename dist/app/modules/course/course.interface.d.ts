import { Types } from "mongoose";
export default interface Course {
    id: string;
    title: string;
    category: Types.ObjectId;
    description: string;
    price: number;
    offerPrice: number;
    rating: number;
    totalRatings: number;
    instructor: Types.ObjectId;
    thumbnail: string;
    lectures: number;
    duration: string;
    projectCount: number;
    studentsEnrolled: number;
    lessons: Types.ObjectId[];
    resources: string[];
    overview: string;
    curriculum: string[];
    software: string[];
    createdAt: Date;
}
//# sourceMappingURL=course.interface.d.ts.map