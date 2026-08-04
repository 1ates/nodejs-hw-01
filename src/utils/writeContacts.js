import fs from 'fs/promises';
import { PATH_DB } from '../constants/contacts.js';

export const writeContacts = async (updatedContacts) => {
  try {
    await fs.writeFile(
      PATH_DB,
      JSON.stringify(updatedContacts, null, 2) + '\n',
    );
    console.log('Veriler başarıyla dosyaya yazıldı.');
  } catch (error) {
    console.error('Dosyaya yazma hatası: ', error);
  }
};
