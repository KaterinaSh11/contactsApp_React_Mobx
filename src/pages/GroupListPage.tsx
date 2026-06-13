import React, { memo } from "react";
import { useSelector } from "react-redux";
import { Col, Row, Spinner, Alert } from "react-bootstrap";

import { GroupContactsCard } from "src/components/GroupContactsCard";

import { useGetGroupsQuery } from "src/store/api/contactsApi";

export const GroupListPage = memo(() => {
  const {
    data: groups = [],
    isLoading,
    error,
  } = useGetGroupsQuery();

  if (isLoading) {
    return <Spinner animation="border" />;
  }

  if (error) {
    return (
      <Alert variant="danger">
        Ошибка загрузки групп
      </Alert>
    );
  }

  return (
    <Row xxl={4}>
      {groups.map((group) => (
        <Col key={group.id}>
          <GroupContactsCard groupContacts={group} withLink />
        </Col>
      ))}
    </Row>
  );
});
