import {createSlice} from "@reduxjs/toolkit"
const initialState={
user:null,
loading:false,
authChecked:false,
error:null

};
const authSlice=createSlice({
    name:"auth",
    initialState,
    reducers:{
        userLoggedOut:(state,action)=>{
            state.user=null;
        },
        setLoginState:(state,action)=>{
            state.loading=action.payload.loading;
            state.user=action.payload.user;
            state.error=action.payload.error;
        }
    }
})
export const {userLoggedOut,setLoginState}=authSlice.actions;
export default authSlice.reducer;