import { Input as AntdInput, theme } from 'antd';
import type { ReactNode } from 'react';

export type InputProps = {
  label?: string;
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  type?: 'text' | 'password' | 'search'; // + search
  size?: 'sm' | 'md' | 'lg';
  error?: string;
  disabled?: boolean;
  prefix?: ReactNode;
  clearable?: boolean;
  onSearch?: (value: string) => void; // вызывается по клику на лупу или Enter
  loading?: boolean; // спиннер вместо лупы (удобно при запросе)
};

const sizeMap = { sm: 'small', md: 'middle', lg: 'large' } as const;

export function Input({
  label,
  onChange,
  onSearch,
  type = 'text',
  size = 'md',
  error,
  clearable,
  loading,
  ...rest
}: InputProps) {
  const { token } = theme.useToken();

  const common = {
    ...rest,
    size: sizeMap[size],
    status: error ? ('error' as const) : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => onChange?.(e.target.value),
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      {label && <label style={{ fontWeight: 500 }}>{label}</label>}

      {type === 'password' ? (
        <AntdInput.Password {...common} />
      ) : type === 'search' ? (
        <AntdInput.Search
          {...common}
          allowClear={clearable}
          loading={loading}
          onSearch={(value) => onSearch?.(value)}
        />
      ) : (
        <AntdInput {...common} allowClear={clearable} />
      )}

      {error && <span style={{ color: token.colorError, fontSize: 12 }}>{error}</span>}
    </div>
  );
}
