import { makeAutoObservable } from 'mobx';

export class FavoriteStore {
  ids: string[] = [];

  constructor() {
    makeAutoObservable(this);

    this.ids = [
      '...',
      '...',
      '...',
      '...'
    ];
  }
}
