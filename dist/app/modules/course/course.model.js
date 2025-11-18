import { Model, Schema } from "mongoose";
const userSchema = new Schema({
    id: { type: String, required: true },
    title: { type: String, required: true },
    category: { type: Schema.Types.ObjectId, ref: "Category", required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    offerPrice: { type: Number, required: true },
    rating: { type: Number, required: true },
    totalRatings: { type: Number, required: true },
    instructor: {
        type: Schema.Types.ObjectId,
        ref: "Instructor",
        required: true,
    },
    thumbnail: { type: String, required: true },
    lectures: { type: Number, required: true },
    duration: { type: String, required: true },
    projectCount: { type: Number, required: true },
    studentsEnrolled: { type: Number, required: true },
    lessons: [{ type: Schema.Types.ObjectId, ref: "Lesson", required: true }],
    resources: [{ type: String, required: true }],
    overview: { type: String, required: true },
    curriculum: [{ type: String, required: true }],
    software: [{ type: String, required: true }],
    createdAt: { type: Date, required: true, default: Date.now },
});
export const CourseModel = new Model("course", userSchema);
//# sourceMappingURL=course.model.js.map