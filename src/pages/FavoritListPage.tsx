import React, { memo } from 'react';
import { useSelector } from 'react-redux';
import { Col, Row, Spinner, Alert } from 'react-bootstrap';

import { ContactCard } from 'src/components/ContactCard';

import { RootState } from 'src/store';

import { useGetContactsQuery } from 'src/store/api/contactsApi';


export const FavoritListPage = memo(() => {
  const {
    data: contacts = [],
    isLoading,
    error
  } = useGetContactsQuery();

  const favoriteIds = useSelector(
    (state: RootState) => state.favorites.ids
  );

  if (isLoading) {
    return (
      <div className="text-center">
        <Spinner animation="border" />
        <div>Загрузка контактов...</div>
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="danger">
        Ошибка загрузки данных
      </Alert>
    );
  }

  const favoriteContacts = contacts.filter(({ id }) =>
    favoriteIds.includes(id)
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
