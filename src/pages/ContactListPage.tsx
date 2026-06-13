import React, { useState } from "react";
import { Col, Row, Alert, Spinner } from "react-bootstrap";
import { observer } from "mobx-react-lite";

import { ContactCard } from "src/components/ContactCard";
import { FilterForm, FilterFormValues } from "src/components/FilterForm";

import { ContactDto } from "src/types/dto/ContactDto";

import { useStores } from "src/store/useStores";

export const ContactListPage = observer(() => {
  const { contactStore, groupStore } = useStores();

  // useEffect(() => {
  //   contactStore.loadContacts();
  //   groupStore.loadGroups();
  // }, [contactStore, groupStore]);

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
    return <Alert variant="danger">{contactStore.error}</Alert>;
  }

  let filteredContacts: ContactDto[] = contactStore.contacts;

  if (filter.name) {
    const name = filter.name.toLowerCase();

    filteredContacts = filteredContacts.filter((contact) =>
      contact.name.toLowerCase().includes(name),
    );
  }

  if (filter.groupId) {
    const group = groupStore.groups.find(
      (group) => group.id === filter.groupId,
    );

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
