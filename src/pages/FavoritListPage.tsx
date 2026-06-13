import React from 'react';
import { observer } from 'mobx-react-lite';
import { Col, Row, Spinner, Alert } from 'react-bootstrap';

import { ContactCard } from 'src/components/ContactCard';

import { useStores } from 'src/store/useStores';

export const FavoritListPage = observer(() => {
  const { contactStore, favoriteStore } = useStores();

  if (contactStore.loading) {
    return (
      <div className="text-center">
        <Spinner animation="border" />
        <div>Загрузка контактов...</div>
      </div>
    );
  }

  if (contactStore.error) {
    return (
      <Alert variant="danger">
        {contactStore.error}
      </Alert>
    );
  }

  const favoriteContacts = contactStore.contacts.filter(({ id }) =>
    favoriteStore.ids.includes(id)
  );

  return (
    <Row xxl={4} className="g-4">
      {favoriteContacts.map((contact) => (
        <Col key={contact.id}>
          <ContactCard
            contact={contact}
            withLink
          />
        </Col>
      ))}
    </Row>
  );
});
