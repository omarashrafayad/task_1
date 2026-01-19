import { createSlice } from "@reduxjs/toolkit";
import { fetchBrands, fetchCategories, fetchDailyEssentials, fetchSmartphones } from "../features/catalogThunks";

interface CatalogState {
    smartphones: any[];
    categories: string[];
    dailyEssentials: any[];
    brands: string[];
    smartphonesLoading: boolean;
    categoriesLoading: boolean;
    dailyEssentialsLoading: boolean;
    brandsLoading: boolean;
}

const initialState: CatalogState = {
    smartphones: [],
    categories: [],
    dailyEssentials: [],
    brands: [],
    smartphonesLoading: true,
    categoriesLoading: true,
    dailyEssentialsLoading: true,
    brandsLoading: true,
};

const catalogSlice = createSlice({
    name: "catalog",
    initialState,
    reducers: {},
    extraReducers: (builder) => {

        builder.addCase(fetchSmartphones.pending, (state) => {
            state.smartphonesLoading = true;
        })
            .addCase(fetchSmartphones.fulfilled, (state, action) => {
                state.smartphones = action.payload;
                state.smartphonesLoading = false;

            })
            .addCase(fetchSmartphones.rejected, (state) => {
                state.smartphonesLoading = false;
            })


            .addCase(fetchCategories.pending, (state) => {
                state.categoriesLoading = true;
            })
            .addCase(fetchCategories.fulfilled, (state, action) => {
                state.categories = action.payload;
                state.categoriesLoading = false;

            })
            .addCase(fetchCategories.rejected, (state) => {
                state.categoriesLoading = false;
            })


            .addCase(fetchDailyEssentials.pending, (state) => {
                state.dailyEssentialsLoading = true;
            })
            .addCase(fetchDailyEssentials.fulfilled, (state, action) => {
                state.dailyEssentials = action.payload;
                state.dailyEssentialsLoading = false;

            })
            .addCase(fetchDailyEssentials.rejected, (state) => {
                state.dailyEssentialsLoading = false;
            })


            .addCase(fetchBrands.pending, (state) => {
                state.brandsLoading = true;
            })
            .addCase(fetchBrands.fulfilled, (state, action) => {
                const brands = action.payload.products.map((p: any) => p.brand);
                state.brands = Array.from(new Set(brands));
                state.brandsLoading = false;

            })
            .addCase(fetchBrands.rejected, (state) => {
                state.brandsLoading = false;
            })

    }
})
export default catalogSlice.reducer;
