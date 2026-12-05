import { Checkbox as AntdCheckbox } from 'antd';

export type CheckboxProps = {
  label?: string;
  checked?: boolean; // если управляем снаружи
  defaultChecked?: boolean; // если не управляем
  indeterminate?: boolean; // «частично выбрано» (чёрточка)
  disabled?: boolean;
  onChange?: (checked: boolean) => void; // сразу true/false
};

export function Checkbox({ label, onChange, ...rest }: CheckboxProps) {
  return (
    <AntdCheckbox {...rest} onChange={(e) => onChange?.(e.target.checked)}>
      {label}
    </AntdCheckbox>
  );
}
