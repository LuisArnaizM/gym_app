import React, { useEffect, useState } from 'react';
import { Card, Avatar, Form, Input } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import '../styles/Components/UserProfile.scss';

const UserProfile = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem('userData');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  if (!user) {
    return <p className="loading-text">Cargando datos del usuario...</p>;
  }

  return (
    <Card title="Mi Perfil" className="user-profile-card">
      <div className="user-profile-header">
        <Avatar
          size={64}
          icon={<UserOutlined />}
          src={user.image || null}
          className="user-avatar"
        />
        <div>
          <h3 className="user-name">{user.name}</h3>
          <small className="user-email">{user.email}</small>
        </div>
      </div>

      <Form layout="vertical">
        <Form.Item label="Nombre">
          <Input value={user.name} readOnly />
        </Form.Item>
        <Form.Item label="Email">
          <Input value={user.email} readOnly />
        </Form.Item>
        <Form.Item label="Teléfono">
          <Input value={user.phone} readOnly />
        </Form.Item>
        <Form.Item label="Rol">
          <Input value={user.role} readOnly />
        </Form.Item>
      </Form>
    </Card>
  );
};

export default UserProfile;
