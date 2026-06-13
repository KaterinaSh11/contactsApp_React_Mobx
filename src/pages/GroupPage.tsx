import React from "react";
import { observer } from "mobx-react-lite";
import { Col, Row, Spinner, Alert } from "react-bootstrap";
import { useParams } from "react-router-dom";

import { ContactCard } from "src/components/ContactCard";
import { Empty } from "src/components/Empty";
import { GroupContactsCard } from "src/components/GroupContactsCard";

import { useStores } from "src/store/useStores";

export const GroupPage = observer(() => {
  const { groupId } = useParams<{ groupId: string }>();

  const { contactStore, groupStore } = useStores();

  if (contactStore.loading || groupStore.loading) {
    return <Spinner animation="border" />;
  }

  if (contactStore.error || groupStore.error) {
    return <Alert variant="danger">Ошибка загрузки данных</Alert>;
  }

  const group = groupStore.groups.find(({ id }) => id === groupId);

  const groupContacts = group
    ? contactStore.contacts.filter(({ id }) => group.contactIds.includes(id))
    : [];

  return (
    <Row className="g-4">
      {group ? (
        <>
          <Col xxl={12}>
            <Row xxl={3}>
              <Col className="mx-auto">
                <GroupContactsCard groupContacts={group} />
              </Col>
            </Row>
          </Col>

          <Col>
            <Row xxl={4} className="g-4">
              {groupContacts.map((contact) => (
                <Col key={contact.id}>
                  <ContactCard contact={contact} withLink />
                </Col>
              ))}
            </Row>
          </Col>
        </>
      ) : (
        <Empty />
      )}
    </Row>
  );
});
