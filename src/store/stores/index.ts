import { ContactStore } from './ContactStore';
import { GroupStore } from './GroupStore';
import { FavoriteStore } from './FavoriteStore';

export const rootStore = {
  contactStore: new ContactStore(),
  groupStore: new GroupStore(),
  favoriteStore: new FavoriteStore()
};
