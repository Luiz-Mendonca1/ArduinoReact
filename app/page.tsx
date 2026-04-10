import Link from 'next/link';
import { opcoesSite } from '@/src/data/conteudo';

export default function HomePage() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6 py-10">
      {opcoesSite.map((item) => (
        <Link 
          key={item.slug} 
          href={`/${item.slug}`}
          className="p-6 border rounded-lg hover:border-blue-500 transition"
        >
          <h3 className="text-xl font-bold">{item.titulo}</h3>
          <p>{item.descricao}</p>
        </Link>
      ))}
    </section>
  );
}