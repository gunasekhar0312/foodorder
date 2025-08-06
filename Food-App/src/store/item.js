import { createSlice } from "@reduxjs/toolkit";
const item = createSlice({
    name:"item",
    initialState:null,
    reducers:{
        addData:(state,action)=> action.payload
    }
})

export const {addData}  = item.actions;
export default item.reducer;