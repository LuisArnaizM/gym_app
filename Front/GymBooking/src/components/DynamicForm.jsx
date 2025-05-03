import React from 'react';
import { Form, Input, Button, Select, DatePicker, InputNumber } from 'antd';
import PropTypes from 'prop-types';

const componentMap = {
  input: Input,
  textarea: Input.TextArea,
  select: Select,
  date: DatePicker,
  number: InputNumber,
};

const DynamicForm = ({
  inputs,
  onSubmit,
  initialValues = {},
  submitText = 'Guardar',
  layout = 'vertical',
}) => {
  const [form] = Form.useForm();

  const handleFinish = (values) => {
    onSubmit(values);
  };

  return (
    <Form
      form={form}
      layout={layout}
      initialValues={initialValues}
      onFinish={handleFinish}
    >
      {inputs.map((field) => {
        const Component = componentMap[field.type] || Input;

        return (
          <Form.Item
            key={field.name}
            label={field.label}
            name={field.name}
            rules={field.rules || []}
          >
            {field.type === 'select' ? (
              <Select placeholder={field.placeholder}>
                {(field.options || []).map((opt) => (
                  <Select.Option key={opt.value} value={opt.value}>
                    {opt.label}
                  </Select.Option>
                ))}
              </Select>
            ) : (
              <Component placeholder={field.placeholder} {...field.props} />
            )}
          </Form.Item>
        );
      })}

      <Form.Item>
        <Button type="primary" htmlType="submit">
          {submitText}
        </Button>
      </Form.Item>
    </Form>
  );
};

DynamicForm.propTypes = {
  inputs: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      label: PropTypes.string,
      type: PropTypes.oneOf(['input', 'textarea', 'select', 'date', 'number']),
      placeholder: PropTypes.string,
      rules: PropTypes.array,
      options: PropTypes.array, // only for select
      props: PropTypes.object,
    })
  ).isRequired,
  onSubmit: PropTypes.func.isRequired,
  initialValues: PropTypes.object,
  submitText: PropTypes.string,
  layout: PropTypes.string,
};

export default DynamicForm;
