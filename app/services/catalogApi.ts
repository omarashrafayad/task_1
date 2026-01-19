import axiosInstance from "./axiosInstance";

export const fetchSmartphonesApi = async (limit = 5) => {
    const res = await axiosInstance.get(`/products/category/smartphones?limit=${limit}`);
    return res.data.products;
}

export const fetchCategoriesApi = async (limit = 5) => {
    const res = await axiosInstance.get(`/products/categories`);
    return res.data.slice(0, limit);
}

export const fetchDailyEssentialsApi = async (limit = 5) => {
    const res = await axiosInstance.get(`/products/category/groceries?limit=${limit}`);
    return res.data.products;
}

export const fetchBrandsApi = async (limit = 5) => {
    const res = await axiosInstance.get(`/products?limit=${limit}`);
    return res.data;
}


