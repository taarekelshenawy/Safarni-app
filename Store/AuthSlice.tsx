import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios, { isAxiosError } from "axios";


type SignupData ={
    name:string,
    email:string,
    password:string,
    password_confirmation:string,
}
export const Signup =createAsyncThunk('register/Auth',
    async(data:SignupData,thunkAPI)=>{
        const {rejectWithValue}=thunkAPI;
        try{
            const response = await axios.post("https://round7-safarni-team-one.huma-volve.com/api/v1/auth/register",data);

            return response.data.data.user.email;

        }catch(error){
            if(isAxiosError(error)){
                if(error.response){
                    return rejectWithValue(error.response.data || 'networking error')
                }
                return rejectWithValue(error.message);
            }

        }
    }
)

// eslint-disable-next-line react-refresh/only-export-components
export const confirmOTP = createAsyncThunk(
  'auth/verifyOtp',
  async (data: { email: string; otp: string }, thunkAPI) => {
    const { rejectWithValue } = thunkAPI;

    try {
      const response = await axios.post(
        "https://round7-safarni-team-one.huma-volve.com/api/v1/auth/verify-otp",
        data
      );

      return response.data.data;
    } catch (error) {
      if (isAxiosError(error)) {
        if (error.response) {
          return rejectWithValue(error.response.data || 'networking error');
        }
        return rejectWithValue(error.message);
      }
    }
  }
);


type stateProps ={
    email:string,
    isLoading:boolean,
    isError:boolean,
    error:string,

}

const state:stateProps ={
    email:'',
    isLoading:false,
    isError:false,
    error:'',
}

const Auth = createSlice({
    name:"Auth",
    initialState:state,
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(Signup.pending,(state)=>{
            state.isLoading=true;

        })

          builder.addCase(Signup.fulfilled,(state,action)=>{
            state.isLoading=false;
            state.email= action.payload

        })

          builder.addCase(Signup.rejected,(state,action)=>{
            state.isLoading=false;
            state.isError=true;
            state.error= action.payload as string;

        })

        /// otp
        builder.addCase(confirmOTP.pending, (state) => {
            state.isLoading = true;
            });

            builder.addCase(confirmOTP.fulfilled, (state,action) => {
            state.isLoading = false;
            state.email =action.payload;
            });

            builder.addCase(confirmOTP.rejected, (state, action) => {
            state.isLoading = false;
            state.isError = true;
            state.error = action.payload as string;
            });


    }
})

export default Auth.reducer;