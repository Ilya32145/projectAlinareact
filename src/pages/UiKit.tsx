import { useState } from 'react';
import { Button, Card, Carousel, Checkbox, Input } from '../components/ui';
import data from '../data.json';

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section style={{ margin: '32px auto', maxWidth: 900, padding: '0 16px' }}>
    <h2>{title}</h2>
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'flex-start' }}>
      {children}
    </div>
  </section>
);

export default function UiKit() {
  const [name, setName] = useState('');

  return (
    <>
      <Section title="Button">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="text">Text</Button>
        <Button danger>Danger</Button>
        <Button disabled>Disabled</Button>
        <Button loading>Loading</Button>
        <Button size="sm">Small</Button>
        <Button size="lg">Large</Button>
      </Section>

      <Section title="Input">
        <Input label="Имя" placeholder="Введите имя" value={name} onChange={setName} clearable />
        <Input label="Пароль" type="password" placeholder="Пароль" />
        <Input label="С ошибкой" error="Поле обязательно" />
        <Input label="Отключено" disabled placeholder="Нельзя писать" />
      </Section>

      <Section title="Checkbox">
        <Checkbox label="Обычный" />
        <Checkbox label="Выбран" defaultChecked />
        <Checkbox label="Частично" indeterminate />
        <Checkbox label="Отключён" disabled />
      </Section>

      <Section title="Card">
        <div style={{ width: 280 }}>
          <Card
            title={data[0].title}
            description={data[0].subtitle}
            image={data[0].image}
            hoverable
            actions={<Button size="sm">Открыть</Button>}
          />
        </div>
        <div style={{ width: 420 }}>
          <Card
            direction="horizontal"
            title={data[1].title}
            description={data[1].subtitle}
            image={data[1].image}
          />
        </div>
      </Section>

      <Section title="Carousel">
        <div style={{ width: '100%' }}>
          <Carousel
            items={data}
            slidesToShow={3}
            dots={false}
            getKey={(el) => el.title}
            renderItem={(el) => (
              <Card title={el.title} description={el.subtitle} image={el.image} />
            )}
          />
        </div>
      </Section>
    </>
  );
}
