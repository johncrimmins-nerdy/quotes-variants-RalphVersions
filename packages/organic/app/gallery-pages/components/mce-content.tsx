export default function MceContent({ content }: { content?: React.ReactNode }) {
  if (content)
    return <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: content }} />;
}
