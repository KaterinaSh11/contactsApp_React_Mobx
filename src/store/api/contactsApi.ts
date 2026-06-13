import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { ContactDto } from 'src/types/dto/ContactDto';
import { GroupContactsDto } from 'src/types/dto/GroupContactsDto';

export const contactsApi = createApi({
  reducerPath: 'contactsApi',

  baseQuery: fetchBaseQuery({
    baseUrl: ''
  }),

  endpoints: (builder) => ({
    getContacts: builder.query<ContactDto[], void>({
      query: () =>
        'https://fs.gcfiles.net/fileservice/file/download/a/177331/sc/280/h/3f9021c6ea91fc0306ceb0e9c2f2e56c.json'
    }),

    getGroups: builder.query<GroupContactsDto[], void>({
      query: () =>
        'https://fs.gcfiles.net/fileservice/file/download/a/177331/sc/398/h/e6c614d4c59fd9b546fb5abdfb456dd5.json'
    })
  })
});

export const {
  useGetContactsQuery,
  useGetGroupsQuery
} = contactsApi;
