import { createFakeContact } from '../utils/createFakeContacts.js';
import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

const generateContacts = async (number) => {
  const contacts = await readContacts();
  const createdContacts = Array.from({ length: number }, createFakeContact);

  try {
    await writeContacts([...contacts, ...createdContacts]);
  } catch (error) {
    console.error('Dosyaya veri ekleme hatası:', error);
  }
};

generateContacts(5);
