// components/common/Breadcrumb.tsx
type Crumb = {
  name: string;
  href?: string;
};

export default function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav className="text-sm text-gray-600 mb-6">
      <ol className="flex space-x-1 md:space-x-2">
        {items.map((item, index) => (
          <li key={index} className="flex items-center">
            {item.href ? (
              <a href={item.href} className="hover:text-red-600">
                {item.name}
              </a>
            ) : (
              <span className="text-red-600 font-semibold">{item.name}</span>
            )}
            {index < items.length - 1 && <span className="mx-1">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
