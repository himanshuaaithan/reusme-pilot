import { createSlice } from "@reduxjs/toolkit";


export interface IUserData {
    user: any
}

const userValue: IUserData = {
    user: null
}

export const userSlice = createSlice({
    name: 'user',
    initialState: userValue,

    reducers: {
        addUser: (state, action) => {
            console.log(`this is payload data in userSlice --------------> `, action.payload)
            state.user = action.payload
        }
    }
})

export const { addUser } = userSlice.actions

export default userSlice.reducer