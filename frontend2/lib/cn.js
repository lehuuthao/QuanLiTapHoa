import {clsx} from 'clsx';
import {twMerge} from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(...inputs));
}
/// twmerge dùng để gộp các class trùng lặp trong tailwindcss lại với nhau
// clsx dùng để nối các chuỗi class lại với nhau

