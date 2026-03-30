import mongoose from 'mongoose';

const postSchema = new mongoose.Schema({
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    body: { type: String, required: true },
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    active: { type: Boolean, default: true },
    fileType: { type: String },
    medial: { type: String },

}, { timestamps: true });

const Post = mongoose.model('Post', postSchema);
export default Post;