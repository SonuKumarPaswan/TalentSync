import mongoose from "mongoose";
const profile = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  school: {type: String},
  degree: {type: String},
  fieldOfStudy: {type: String},
});

const workSchema = new mongoose.Schema({
  company: {type: String},
  position: {type: String},
  years: {type: Number},
});

const profileSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  bio: {type: String},
  currentPost: {type: String},
  pastworks: [workSchema],
  education: [educationSchema],
}, {timestamps: true});

const Profile = mongoose.model("Profile", profileSchema);
export default Profile;
