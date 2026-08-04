import { createFakeContact } from '../utils/createFakeContacts.js';
import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

export const addOneContact = async () => {
  const contacts = await readContacts();
  const createdContact = createFakeContact();

  try {
    await writeContacts([...contacts, createdContact]);
  } catch (error) {
    console.error('Dosyaya veri ekleme hatası:', error);
  }
};

addOneContact();
