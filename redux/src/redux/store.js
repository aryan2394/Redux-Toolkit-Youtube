import {configureStore} from "@reduxjs/toolkit"
import counterReducer from "./features/counterSlice.js"
export const store=configureStore({
    reducer:{
        counter:counterReducer
    }
})
// ab aapne samjahiye ek mall khola hai ab ab unke anadar kya dukan khologe aur usmein kya rahega ye nahi bataya hai 
// export kar diya hai taaki koi bhi use kar sakein and 
// jaise aapne global store banaya hai toh agar aap chahte haia kii sab isko use kar sakein toh go to main file and isko wrap kar do jaise ki contextApi ko karte hai 