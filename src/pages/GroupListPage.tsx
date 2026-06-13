import React from "react";
import { observer } from "mobx-react-lite";
import { Col, Row, Spinner, Alert } from "react-bootstrap";

import { GroupContactsCard } from "src/components/GroupContactsCard";
import { useStores } from "src/store/useStores";

export const GroupListPage = observer(() => {
  const { groupStore } = useStores();

  if (groupStore.loading) {
    return <Spinner animation="border" />;
  }

  if (groupStore.error) {
    return <Alert variant="danger">{groupStore.error}</Alert>;
  }

  return (
    <Row xxl={4}>
      {groupStore.groups.map((group) => (
        <Col key={group.id}>
          <GroupContactsCard groupContacts={group} withLink />
        </Col>
      ))}
    </Row>
  );
});
