import React, { useState } from "react";
import { Col, Row, Alert, Spinner } from "react-bootstrap";
import { observer } from 'mobx-react-lite';

import { ContactCard } from "src/components/ContactCard";
import { FilterForm, FilterFormValues } from "src/components/FilterForm";

import { ContactDto } from "src/types/dto/ContactDto";

import { useStores } from "src/store/useStores";

// import { useGetContactsQuery, useGetGroupsQuery } from "src/store/api/contactsApi";

export const ContactListPage = observer(() => {
  // const { 
  //   data: contacts = [], 
  //   isLoading, 
  //   error 
  // } = useGetContactsQuery();

  // const { 
  //   data: groups = [] 
  // } = useGetGroupsQuery();

  const { contactStore, groupStore } = useStores();

  const [filter, setFilter] = useState<Partial<FilterFormValues>>({});

  const onSubmit = (fv: Partial<FilterFormValues>) => {
    setFilter(fv);
  };

  if (contactStore.loading) {
    return (
      <div className="text-center">
        <Spinner animation="border" />
        <div>Загрузка контактов...</div>
      </div>
    );
  }

  if (contactStore.error) {
    return <Alert variant="danger">Ошибка загрузки данных</Alert>;
  }

  let filteredContacts: ContactDto[] = contactStore.contacts;

  if (filter.name) {
    const name = filter.name.toLowerCase();

    filteredContacts = filteredContacts.filter((contact) =>
      contact.name.toLowerCase().includes(name),
    );
  }

  if (filter.groupId) {
    const group = groupStore.groups.find((group) => group.id === filter.groupId);

    if (group) {
      filteredContacts = filteredContacts.filter((contact) =>
        group.contactIds.includes(contact.id),
      );
    }
  }

  return (
    <Row xxl={1}>
      <Col className="mb-3">
        <FilterForm
          groupContactsList={groupStore.groups}
          initialValues={{}}
          onSubmit={onSubmit}
        />
      </Col>

      <Col>
        <Row xxl={4} className="g-4">
          {filteredContacts.map((contact) => (
            <Col key={contact.id}>
              <ContactCard contact={contact} withLink />
            </Col>
          ))}
        </Row>
      </Col>
    </Row>
  );
});
