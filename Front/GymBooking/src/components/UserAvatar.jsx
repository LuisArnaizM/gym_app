import { Avatar } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import '../styles/Components/UserAvatar.scss'

function UserAvatar({ image, title, subtitle, size = 64 }) {
  return (
    <div className="user-avatar-container">
      <Avatar
        size={size}
        src={image}
        icon={!image && <UserOutlined />}
      />
      <div className="user-avatar-texts">
        <div className="user-avatar-title">{title}</div>
        <div className="user-avatar-subtitle">{subtitle}</div>
      </div>
    </div>
  );
}

export default UserAvatar;
