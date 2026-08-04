import { PATH_DB } from '../constants/contacts.js';
import fs from 'node:fs/promises';

export const readContacts = async () => {
  try {
    const fileContent = await fs.readFile(PATH_DB, 'utf-8');
    console.log('Veriler başarıyla okundu.');

    return JSON.parse(fileContent);
  } catch (error) {
    console.error('Dosya okuma hatası: ', error);
  }
};
