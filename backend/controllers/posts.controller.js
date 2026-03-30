import Profile from "../models/profile.model";
import User from "../models/user.models";

export const activeCheck = (req, res) => {
  return res.status(200).json({message: "Post is active"});
};

