import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { FavoriteContactsDto } from 'src/types/dto/FavoriteContactsDto';

interface FavoriteState {
  ids: FavoriteContactsDto;
}

const initialState: FavoriteState = {
  ids: [
    "ecd667da-0513-4dd5-ba50-e7cc69f6573c",
    "84465d40-ef7b-41c7-8de4-29e7fb4ddd21",
    "0fc3c0ea-0e30-439b-bf2d-393e044788b2",
    "08b8735f-c1b6-4029-a96b-3d3e91869727"
  ]
};

const favoriteSlice = createSlice({
  name: 'favorites',

  initialState,

  reducers: {
    setFavorites(
      state,
      action: PayloadAction<FavoriteContactsDto>
    ) {
      state.ids = action.payload;
    }
  }
});

export const { setFavorites } =
  favoriteSlice.actions;

export default favoriteSlice.reducer;
