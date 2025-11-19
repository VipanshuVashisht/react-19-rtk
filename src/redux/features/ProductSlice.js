import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchProducts = createAsyncThunk(
    "productSlice/fetchProducts",

    async () => {
        const res = await fetch('https://dummyjson.com/products');
        const jsonRes = await res.json();
        return jsonRes.products;
    }
)

const initialState = {
    items: [],
    status: undefined,
    error: null
}

const productSlice = createSlice({
    name: 'productSlice',
    initialState,
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.status = "success",
                state.items = action.payload
            })
    }
})

export default productSlice.reducer
