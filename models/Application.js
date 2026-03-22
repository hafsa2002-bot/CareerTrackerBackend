import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
    user: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        // required: true 
    },
    companyName: { type: String, required: true },
    position: { type: String, required: true },
    jobLink: { type: String },
    period: { type: String, required: true },
    status: {
        type: String,
        enum: ['applied', 'interviewing', 'accepted', 'rejected'],
        default: 'applied'
    },
    dateApplied: { type: Date, required: true },
    notes: { type: String }
}, {timestamps: true});

export default mongoose.model('Application', applicationSchema);