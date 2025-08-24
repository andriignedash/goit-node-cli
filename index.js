const { program } = require('commander');
const {
  listContacts,
  getContactById,
  removeContact,
  addContact,
} = require('./contacts');

program
  .requiredOption('-a, --action <type>', 'action type: list|get|add|remove')
  .option('-i, --id <id>', 'contact id')
  .option('-n, --name <name>', 'contact name')
  .option('-e, --email <email>', 'contact email')
  .option('-p, --phone <phone>', 'contact phone');

program.parse(process.argv);
const argv = program.opts();

async function invokeAction({ action, id, name, email, phone }) {
  switch (action) {
    case 'list': {
      const contacts = await listContacts();
      console.table(contacts);
      break;
    }
    case 'get': {
      const contact = await getContactById(id);
      console.log(contact);
      break;
    }
    case 'add': {
      const contact = await addContact(name, email, phone);
      console.log(contact);
      break;
    }
    case 'remove': {
      const contact = await removeContact(id);
      console.log(contact);
      break;
    }
    default:
      console.warn('Unknown action type!');
  }
}

invokeAction(argv).catch(err => {
  console.error('Error:', err.message);
  process.exit(1);
});
