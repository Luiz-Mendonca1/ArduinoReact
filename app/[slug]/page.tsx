import { opcoesSite } from '@/src/data/conteudo';
import { notFound } from 'next/navigation';

export default async function PaginaArduino({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const arduino = opcoesSite.find((item) => item.slug === slug);

  if (!arduino) {
    notFound();
  }

  return (
    <article className="py-10 max-w-4xl mx-auto px-4">
      <div className="flex justify-center mb-8">
        <img 
          src={arduino.imageURL} 
          alt={arduino.titulo} 
          className="rounded-lg shadow-md max-h-64 object-contain bg-white p-4"
        />
      </div>

      <h1 className="text-4xl font-bold mb-4 text-blue-700">{arduino.titulo}</h1>
      <p className="text-xl text-gray-600 mb-6 italic border-l-4 border-blue-500 pl-4">
        {arduino.descricao}
      </p>
      
      <div className="prose lg:prose-xl text-gray-800 leading-relaxed">
        <p>{arduino.textoLongo}</p>
      </div>
    </article>
  );
}