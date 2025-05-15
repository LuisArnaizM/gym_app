import { useEffect, useState } from 'react';
import { Form, Input, Button, Select, DatePicker, InputNumber, Checkbox  } from 'antd';
import PropTypes from 'prop-types';
import { Upload } from 'antd';
import { UploadOutlined } from '@ant-design/icons';

import { generateTimeSlots } from '../manager/utils';

// Añade 'image' al map
const componentMap = {
  input: Input,
  textarea: Input.TextArea,
  select: Select,
  date: DatePicker,
  number: InputNumber,
  checkbox: Checkbox,
  image: Upload, 
};


const DynamicForm = ({
  inputs,
  onSubmit,
  initialValues = {},
  submitText = 'Guardar',
  layout = 'vertical',
}) => {
  const [form] = Form.useForm();
  const [localInputs, setLocalInputs] = useState(inputs);

  useEffect(() => {
    setLocalInputs(inputs);
    form.setFieldsValue(initialValues);
  }, [inputs, initialValues]);


  const handleFinish = async (values) => {
    // Procesar imagen si existe
    if (values.image && Array.isArray(values.image) && values.image.length > 0) {
      const fileObj = values.image[0].originFileObj;
      values.image = fileObj;
    }

    const result = await onSubmit(values);
    if (result !== false) {
      form.resetFields();
    }
  };

  const handleServiceChange = (value) => {
    const selectedService = localInputs
      .find((f) => f.name === 'service_id')
      ?.options.find((opt) => opt.value === value);

    if (!selectedService) return;
    console.log(selectedService);
    console.log(selectedService._fullData);
    const duration = selectedService._fullData?.duration_hours;
    const timeOptions = generateTimeSlots(duration * 60);
    console.log(timeOptions);
    
    // Clona los inputs y actualiza solo el campo time
    const updatedInputs = localInputs.map((input) => {
      if (input.name === 'time') {
        return {
          ...input,
          options: timeOptions,
        };
      }
      return input;
    });

    setLocalInputs(updatedInputs);

    form.setFieldsValue({ time: undefined });
  };



  
  useEffect(() => {
    form.setFieldsValue(initialValues);
  }, [initialValues]);

  return (
    <Form
      form={form}
      layout={layout}
      initialValues={initialValues}
      onFinish={handleFinish}
    >
      {localInputs.map((field) => {
        const Component = componentMap[field.type] || Input;

        return (
          <Form.Item
            key={field.name}
            label={field.type === 'checkbox' ? null : field.label}
            name={field.name}
            rules={field.rules || []}
            valuePropName={field.type === 'checkbox' ? 'checked' : 'value'} 
          >
            {field.type === 'image' ? (
                <Upload
                  listType="picture"
                  maxCount={1}
                  beforeUpload={() => false} // evita subida automática
                  {...field.props}
                >
                  <Button icon={<UploadOutlined />}>Subir imagen</Button>
                </Upload>
              ) : field.type === 'date' ? (
              <DatePicker
                placeholder={field.placeholder}
                {...field.props}
                disabledDate={(current) => {
                  if (!field.availableDates) return false;
                  const formatted = current.format('YYYY-MM-DD');
                  return !field.availableDates.includes(formatted);
                }}
              />
            ) : field.type === 'select' ? (
              <Select 
              placeholder={field.placeholder}
              onChange={field.name === 'service_id' ? handleServiceChange : undefined}>
                {(field.options || []).map((opt) => (
                  <Select.Option key={opt.value} value={opt.value}>
                    {opt.label}
                  </Select.Option>
                ))}
              </Select>
            ) : field.type === 'checkbox' ? (
              <Checkbox {...field.props}>{field.label}</Checkbox>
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
