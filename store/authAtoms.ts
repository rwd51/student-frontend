import { atom } from 'jotai';

export const myProfileAtom = atom<{
  id: number | null;
  name: string | null;
  email: string | null;
  country: string | null;
  profileImage: string | null;
}>({
  id: null,
  name: null,
  email: null,
  country: null,
  profileImage: null,
});
export const userNameAtom = atom<string | null>(null);
export const userIdAtom = atom<string | number | null>(null);
