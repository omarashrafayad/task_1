import { createAsyncThunk } from "@reduxjs/toolkit";
import { fetchSmartphonesApi,fetchCategoriesApi,fetchDailyEssentialsApi,fetchBrandsApi } from "../services/catalogApi";
export const fetchSmartphones = createAsyncThunk("catalog/fetchSmartphones",async(limit:number)=>{
    return await fetchSmartphonesApi(limit);
})

export const fetchCategories = createAsyncThunk("catalog/fetchCategories",async(limit:number)=>{
    return await fetchCategoriesApi(limit);
})

export const fetchDailyEssentials = createAsyncThunk("catalog/fetchDailyEssentials",async(limit:number)=>{
    return await fetchDailyEssentialsApi(limit);
})

export const fetchBrands = createAsyncThunk("catalog/fetchBrands",async(limit:number)=>{
    return await fetchBrandsApi(limit);
})
