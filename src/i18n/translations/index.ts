import type { Locale } from '../config';
import { en } from './en';
import { pl } from './pl';
import { ru } from './ru';

export const dictionaries = { en, ru, pl };

export const useTranslations = (locale: Locale) => dictionaries[locale];
