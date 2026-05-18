import mongoose from "mongoose";


const UserSchema = mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true, select: false },
    plan: { type: String, enum: ["free", "pro"], default: "free" },
    analysisCount: { type: Number, default: 0 },
    lastAnalysisDate: { type: Date, default: null }

} , {timeStamp: true} )

export const User = mongoose.model("user", UserSchema)