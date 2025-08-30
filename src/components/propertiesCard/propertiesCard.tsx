interface Props {
  list: Item[];
}

interface Item {
  name: string;
  value?: string;
}

export function PropertiesCard({ list }: Props) {
  if (list.length === 0) {
    return null;
  }

  return (
    <dl className="grid grid-cols-4 gap-2 p-2 border border-gray-300 rounded shadow">
      {list.map(({ name, value }) => (
        <div key={name}>
          <dt className="font-bold">{name}:</dt>
          <dd>{value || "-"}</dd>
        </div>
      ))}
    </dl>
  );
}
