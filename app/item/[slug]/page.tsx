import ItemPageComponent from '../ItemPageComponent';
import { fetchProductById } from '@/app/api/presentation/controller/controller';

export async function generateMetadata({
  params,
}: {
  params: Promise<{
    slug: string;
  }>;
}) {

  const slug = (await params)?.slug;
  const data = await fetchProductById(slug)
  if (!data) return { title: 'No data found!' };

  return {
    title: data?.prod_name,
    description: data?.desc?.slice(0,50),
    openGraph: {
      title: data?.prod_name,
      description: data?.desc?.slice(0,50),
      images: [
        {
          url: data?.thumbnail + '?w=1200&h=630&fit=crop',
          width: 1200,
          height: 630,
        },
      ],

      type: 'article',
    },
    twitter: {
      card: 'summary',
      title: data?.prod_name,
      description: data?.desc?.slice(0,50),
      images: [data?.thumbnail],
    },
  };
}

const ItemPage = async ({
  params,
}: {
  params: Promise<{
    slug: string;
  }>;
}) => {
  const slug = (await params)?.slug;
  const data = await fetchProductById(slug);
  return <ItemPageComponent data={data} />;
};

export default ItemPage;
