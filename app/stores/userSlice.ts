import { createSlice } from "@reduxjs/toolkit";
import { api } from "../api";


const userSlice = createSlice({
    name: "user",
    initialState: {
        name: "kyh",
        age: 20
    },
    reducers: {
        setName: (state, action) => {
            
        }
    },
    extraReducers: (builder) => {
        builder
            .addMatcher(api.endpoints.getUser.matchFulfilled, (state, action) => {
                console.log(action.payload);
                state.name = action.payload[1].name;
                state.age = action.payload[1    ].age;
        })
    },
})

export const { setName } = userSlice.actions;
const userReducer = userSlice.reducer;
export default userReducer;