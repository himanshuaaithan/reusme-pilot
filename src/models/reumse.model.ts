import { IResume } from "@/types/resume.types";
import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema<IResume>({
    userId: {
        type: mongoose.Types.ObjectId,
        ref: 'user',
        required: true
    },
    profile: {
        name: {
            type: String,
            default: ''
        },
        email: {
            type: String,
            default: ''
        },
        gitHub: {
            type: String,
            default: ''
        },
        linkedIn: {
            type: String,
            default: ''
        }
    },
    summery: {
        type: String,
        default: ''
    },
    language: {
        skills: [],
        description: {
            type: String,
            default: ''
        }
    },
    education: [
        {
            degree: {
                type: String,
                default: ''
            },
            startDate: {
                type: Date,
                default: ''
            },
            endDate: {
                type: Date,
                default: ''
            },
            description: {
                type: String,
                default: ''
            }
        }
    ],
    projects: [
        {
            title: {
                type: String,
                default: ''
            },
            tackStack: [],
            description: {
                type: String,
                default: ''
            }
        }
    ]
})

const resumeModel = mongoose.models.reusme || mongoose.model('resume', resumeSchema)

export default resumeModel