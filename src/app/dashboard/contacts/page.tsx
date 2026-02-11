import { ContactsClientPage } from './components/contacts-client-page';

export default function ContactsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">
          Contacts
        </h1>
        <p className="text-muted-foreground">
          Manage your contacts and their details.
        </p>
      </div>
      <ContactsClientPage />
    </div>
  );
}
