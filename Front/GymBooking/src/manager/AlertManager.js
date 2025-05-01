import { message, notification, Modal } from 'antd';

//success warning error info 
class AlertManager {
  static toast(type = 'info', content = '') {
    message[type](content);
  }

  static notify(type = 'info', title = '', description = '') {
    notification[type]({
      message: title,
      description: description,
      placement: 'bottomRight',
    });
  }

  static confirm({ title, content, onOk, onCancel }) {
    Modal.confirm({
      title,
      content,
      okText: 'Confirmar',
      cancelText: 'Cancelar',
      onOk,
      onCancel,
    });
  }
}

export default AlertManager;
