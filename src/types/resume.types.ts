import mongoose from "mongoose";

export interface IProfile {
    name:string;
    email:string;
    gitHub:string;
    linkedIn?:string;
}
export interface ILang {
    skills:[];
    description:string
}
export interface IEducation{
    degree:string,
    startDate:Date;
    endDate:Date;
    description:string
}

export interface Iprojects{
    title:string;
    techStack:[];
    description:string
}

export interface IResume {
    userId:mongoose.Types.ObjectId;
    profile:IProfile;
    summery:string;
    language:ILang;
    education:IEducation[];
    projects:Iprojects[]
}