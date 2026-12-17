import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react'

export const phrasesApi = createApi({
  reducerPath: 'phrasesApi',
  baseQuery: fetchBaseQuery({baseUrl: '/'}),
  endpoints: (builder) => ({
    getPhrases: builder.query({
      query: () => 'phrases.json',
    }),
  }),
})

export const {useGetPhrasesQuery} = phrasesApi