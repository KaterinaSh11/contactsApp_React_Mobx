import React, { memo } from 'react';
import { Col, Row, Spinner, Alert } from 'react-bootstrap';
import { useParams } from 'react-router-dom';

import { ContactCard } from 'src/components/ContactCard';
import { Empty } from 'src/components/Empty';
import { GroupContactsCard } from 'src/components/GroupContactsCard';

import { useGetContactsQuery,useGetGroupsQuery } from 'src/store/api/contactsApi';

export const GroupPage = memo(() => {
  const { groupId } = useParams<{ groupId: string }>();

  const {
    data: contacts = [],
    isLoading: contactsLoading,
    error: contactsError
  } = useGetContactsQuery();

  const {
    data: groups = [],
    isLoading: groupsLoading,
    error: groupsError
  } = useGetGroupsQuery();

  if (contactsLoading || groupsLoading) {
    return <Spinner animation="border" />;
  }

  if (contactsError || groupsError) {
    return (
      <Alert variant="danger">
        Ошибка загрузки данных
      </Alert>
    );
  }

  const group = groups.find(
    ({ id }) => id === groupId
  );

  const groupContacts = group
    ? contacts.filter(({ id }) =>
        group.contactIds.includes(id)
      )
    : [];

  return (
    <Row className="g-4">
      {group ? (
        <>
          <Col xxl={12}>
            <Row xxl={3}>
              <Col className="mx-auto">
                <GroupContactsCard
                  groupContacts={group}
                />
              </Col>
            </Row>
          </Col>

          <Col>
            <Row xxl={4} className="g-4">
              {groupContacts.map((contact) => (
                <Col key={contact.id}>
                  <ContactCard
                    contact={contact}
                    withLink
                  />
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
