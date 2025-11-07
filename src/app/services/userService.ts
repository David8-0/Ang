import { Injectable,signal } from '@angular/core';

export interface IUser{
  id:number,
  name:string,
  role:'admin' | 'user'
}

const USER_STORAGE_KEY = 'app_user';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private _user =  signal<IUser|null>(this.loadUserFromStorage());
  readonly user = this._user.asReadonly();

  private loadUserFromStorage(): IUser | null {
    try {
      const stored = localStorage.getItem(USER_STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored) as IUser;
      }
    } catch (error) {
      console.error('Error loading user from localStorage:', error);
      localStorage.removeItem(USER_STORAGE_KEY);
    }
    return null;
  }

  private saveUserToStorage(user: IUser | null): void {
    try {
      if (user) {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(USER_STORAGE_KEY);
      }
    } catch (error) {
      console.error('Error saving user to localStorage:', error);
    }
  }

  setUser(user: IUser) {
    this._user.set(user);
    this.saveUserToStorage(user);
  }

  clearUser() {
    this._user.set(null);
    this.saveUserToStorage(null);
  }
}
