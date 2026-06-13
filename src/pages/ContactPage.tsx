import React, { FC, useMemo } from 'react';
import { Col, Row, Spinner, Alert  } from 'react-bootstrap';
import { useParams } from 'react-router-dom';

import { ContactCard } from 'src/components/ContactCard';
import { Empty } from 'src/components/Empty';

import { useGetContactsQuery } from 'src/store/api/contactsApi';


export const ContactPage: FC = () => {
  const { contactId } = useParams<{ contactId: string }>();

  const {
    data: contacts = [],
    isLoading,
    error
  } = useGetContactsQuery();

  const contact = useMemo(
    () => contacts.find(({ id }) => id === contactId),
    [contacts, contactId]
  );


  if (isLoading) {
    return <Spinner animation="border" />;
  }

  if (error) {
    return <Alert variant="danger">Ошибка загрузки</Alert>;
  }

  return (
    <Row xxl={3}>
      <Col className="mx-auto">
        {contact ? <ContactCard contact={contact} /> : <Empty />}
      </Col>
    </Row>
  );
};
