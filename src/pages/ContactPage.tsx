import React, { FC, useMemo } from 'react';
import { observer } from 'mobx-react-lite';
import { useParams } from 'react-router-dom';
import { Col, Row, Spinner, Alert  } from 'react-bootstrap';

import { ContactCard } from 'src/components/ContactCard';
import { Empty } from 'src/components/Empty';

import { useStores } from 'src/store/useStores';

export const ContactPage: FC = observer(() => {
  const { contactId } = useParams<{ contactId: string }>();

  const { contactStore } = useStores();

  const contact = contactStore.contacts.find(({ id }) => id === contactId);

  if (contactStore.loading) {
    return <Spinner animation="border" />;
  }

  if (contactStore.error) {
    return <Alert variant="danger">{contactStore.error}</Alert>;
  }

  return (
    <Row xxl={3}>
      <Col className="mx-auto">
        {contact ? <ContactCard contact={contact} /> : <Empty />}
      </Col>
    </Row>
  );
});
