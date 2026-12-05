import type { FormProps } from 'antd';
import { Button, Checkbox, Form, Input } from 'antd';
import type { User } from '../../shared/types/User';

export type FieldType = {
  username?: string;
  password?: string;
  remember?: boolean;
};

type Props = {
  onLogin: (u: User, remember: boolean) => void;
  isRegister?: boolean;
};

export function SignUpMenu({ onLogin, isRegister }: Props) {
  const onFinish: FormProps<FieldType>['onFinish'] = (values) => {
    onLogin(
      {
        username: values.username!,
        password: values.password!,
      },
      values.remember ?? false,
    );
  };

  return (
    <Form
      name="basic"
      labelCol={{ span: 8 }}
      wrapperCol={{ span: 16 }}
      style={{ maxWidth: 600 }}
      initialValues={{ remember: true }}
      onFinish={onFinish}
      autoComplete="off"
    >
      <Form.Item<FieldType>
        label="Username"
        name="username"
        rules={[{ required: true, message: 'Please input your username!' }]}
      >
        <Input />
      </Form.Item>

      <Form.Item<FieldType>
        label="Password"
        name="password"
        rules={[{ required: true, message: 'Please input your password!' }]}
      >
        <Input.Password />
      </Form.Item>

      {!isRegister && (
        <Form.Item<FieldType> name="remember" valuePropName="checked" label={null}>
          <Checkbox>Remember me</Checkbox>
        </Form.Item>
      )}

      <Form.Item label={null}>
        <Button type="primary" htmlType="submit">
          {isRegister ? 'Sign up' : 'Submit'}
        </Button>
      </Form.Item>
    </Form>
  );
}
