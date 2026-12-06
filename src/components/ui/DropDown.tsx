import { Dropdown as AntdDropdown } from 'antd';
import { DownOutlined } from '@ant-design/icons';
import type { ReactNode } from 'react';
import Button from './Button';
import type { ButtonProps } from './Button';

export type DropdownItem = {
  key: string; // уникальный id пункта
  label: string; // текст пункта
  icon?: ReactNode; // иконка пункта
  danger?: boolean; // красный пункт (например, «Удалить»)
  disabled?: boolean;
};

export type DropdownProps = {
  label?: string; // текст на кнопке
  items: DropdownItem[];
  onSelect?: (key: string) => void; // вызывается при выборе пункта
  trigger?: 'click' | 'hover'; // открывать по клику или по наведению
  placement?: 'bottomLeft' | 'bottomRight' | 'topLeft' | 'topRight';
  // ButtonProps должны существовать только в рамках компонента  Button
  variant?: ButtonProps['variant']; // вид кнопки
  size?: ButtonProps['size'];
  disabled?: boolean;
  icon?: ReactNode; // иконка на кнопке
};

export function Dropdown({
  label,
  items,
  onSelect,
  icon = <DownOutlined />,
  trigger = 'click',
  placement = 'bottomLeft',
  variant = 'outline',
  size = 'md',
  disabled = false,
}: DropdownProps) {
  return (
    <AntdDropdown
      trigger={[trigger]}
      placement={placement}
      disabled={disabled}
      menu={{ items, onClick: ({ key }) => onSelect?.(key) }}
    >
      {/* span нужен, чтобы выпадашка могла «прицепиться» к кнопке */}
      <span style={{ display: 'inline-block' }}>
        <Button variant={variant} size={size} disabled={disabled} icon={icon}>
          {label}
        </Button>
      </span>
    </AntdDropdown>
  );
}
