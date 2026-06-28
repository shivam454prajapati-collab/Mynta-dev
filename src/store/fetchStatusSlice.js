import { createSlice } from "@reduxjs/toolkit"


const fetchStatusSlice= createSlice({

    name :"fetchStatus",
    initialState:{
        fetchDone:'false',
        currentlyFetching:'false',
    },
    reducers:{
        markDOne:(state )=>{
            return state.fetchDone=true;
        }
    ,

     
        markFetchingStarted:(state )=>{
            return state.currentlyFetching=true;
        },

         markFetchingFinished:(state )=>{
            return state.currentlyFetching=false;
        }
    }


});

export default fetchStatusSlice