import axios, { type CreateAxiosDefaults } from 'axios';

export const strapi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_STRAPI_URL,
} as CreateAxiosDefaults);

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
} as CreateAxiosDefaults);
