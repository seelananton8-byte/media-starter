import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { usersReducer } from './usersSlice';
import { albumsApi } from './apis/albumsApi';
import { photosApi } from './apis/photosApi';


export const store = configureStore({
    reducer: {
         users: usersReducer,
         [albumsApi.reducerPath] : albumsApi.reducer,
         [photosApi.reducerPath] : photosApi.reducer
    },
    middleware: (getDefaultMiddleware) => {
        return getDefaultMiddleware()
        .concat(albumsApi.middleware)
        .concat(photosApi.middleware);
         },
});


setupListeners(store.dispatch)

export * from './fetchUsers';
export * from './addUser';
export * from './removeUser';
export const { useFetchAlbumsQuery, useAddAlbumMutation, useRemoveAlbumMutation } = albumsApi;
export const { useFetchPhotosQuery, useAddPhotoMutation, useRemovePhotoMutation } = photosApi;


