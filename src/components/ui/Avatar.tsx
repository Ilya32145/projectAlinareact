import { Avatar as AntdAvatar, Dropdown } from 'antd';
import { DeleteOutlined, UploadOutlined, UserOutlined } from '@ant-design/icons';
import { useRef, useState } from 'react';
import type { ChangeEvent } from 'react';

export type AvatarProps = {
  src?: string; // начальная картинка (если есть)
  size?: number; // размер в пикселях
  onChange?: (file: File) => void; // вызывается, когда выбрали новое фото
  onRemove?: () => void; // вызывается, когда фото удалили
};

export function Avatar({ src, size = 40, onChange, onRemove }: AvatarProps) {
  const [image, setImage] = useState<string | undefined>(src);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImage(URL.createObjectURL(file)); // показываем выбранное фото сразу
    onChange?.(file);
    e.target.value = ''; // чтобы можно было выбрать тот же файл ещё раз
  };

  const items = [
    { key: 'upload', label: 'Загрузить фото', icon: <UploadOutlined /> },
    // «Удалить» показываем, только если фото уже есть
    ...(image
      ? [{ key: 'remove', label: 'Удалить фото', icon: <DeleteOutlined />, danger: true }]
      : []),
  ];

  const handleSelect = (key: string) => {
    if (key === 'upload') inputRef.current?.click(); // открыть выбор файла
    if (key === 'remove') {
      setImage(undefined);
      onRemove?.();
    }
  };

  return (
    <>
      <Dropdown
        trigger={['click']}
        placement="bottomRight"
        menu={{ items, onClick: ({ key }) => handleSelect(key) }}
      >
        <span style={{ cursor: 'pointer', display: 'inline-flex' }}>
          <AntdAvatar size={size} src={image} icon={<UserOutlined />} />
        </span>
      </Dropdown>

      {/* скрытое поле выбора файла, его открывает пункт меню */}
      <input ref={inputRef} type="file" accept="image/*" hidden onChange={handleFile} />
    </>
  );
}
