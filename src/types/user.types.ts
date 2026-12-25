
export interface IUser {
    name: string;
    email: string;
    password: string;
    phoneNo?: string;
    createAtDate?: Date;
    updateAtDate?: Date;
    profilePic?: string;

    validatePassword(password: string): Promise<boolean>
}

export interface IRegisterBody {
    name: string;
    email: string;
    password: string;
    phoneNo?: string;
    profilePic?: string;
}


export interface ILoginBody {
    email: string,
    password: string
}

export interface IDecoded {
    email: string
    id: string,
    iat: number,
    exp: number
}