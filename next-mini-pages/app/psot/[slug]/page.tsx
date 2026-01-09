type Props = {
  params: {
    slug: string;
  };
};

export default function PostPage({ params }: Props) {
  return (
    <div>
      <h1 className="text-2xl font-bold">Post: {params.slug}</h1>
      <p className="mt-2">
        This page uses dynamic routing in Next.js.
      </p>
    </div>
  );
}
