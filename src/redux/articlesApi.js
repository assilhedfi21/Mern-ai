
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const articlesApi = createApi({
  reducerPath: 'articlesApi',

  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:5000/api',
  }),

  tagTypes: ['Articles'],

  endpoints: (builder) => ({
    // Récupérer les articles
    getArticles: builder.query({
      query: () => '/articles',
      providesTags: ['Articles'],
    }),

    // Ajouter un article
    addArticle: builder.mutation({
      query: (body) => ({
        url: '/articles',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Articles'],
    }),
  }),
});

// Génération automatique des hooks
export const {
  useGetArticlesQuery,
  useAddArticleMutation,
} = articlesApi;
