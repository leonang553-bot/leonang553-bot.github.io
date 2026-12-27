const muted = 'text-sm leading-relaxed text-gray-500 dark:text-[#9CA3AF]';
const cell = 'border-b border-gray-200 py-2.5 pr-3 align-top hyphens-auto last:pr-0 sm:pr-4 dark:border-[#3A3F4B]';

/** Turns web addresses into links. */
function withLinks(text: string) {
  return text.split(/(https?:\/\/\S*[^\s.,)\]])/).map((part, i) =>
    i % 2 ? (
      <a
        key={i}
        href={part}
        target="_blank"
        rel="noopener noreferrer"
        className="break-all underline underline-offset-2 hover:text-[#60A5FA] transition-colors"
      >
        {part}
      </a>
    ) : (
      part
    ),
  );
}

function Table({ source }: { source: string }) {
  const [head, , ...rows] = source
    .split('\n')
    .map(line => line.split('|').slice(1, -1).map(value => value.trim()));
  const isNumber = head.map((_, column) => rows.every(row => /^[\d.%() ]+$/.test(row[column])));
  const align = (column: number) => (isNumber[column] ? 'text-right tabular-nums' : 'text-left');

  return (
    <div className="my-4 overflow-x-auto">
      <table className="w-full text-[13px] text-gray-700 sm:text-sm dark:text-[#E4E6EB]">
        <thead className="align-bottom">
          <tr>
            {head.map((name, column) => (
              <th key={column} className={`${cell} ${align(column)} font-bold`}>
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((value, column) => (
                <td key={column} className={`${cell} ${align(column)}`}>
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Draws the parts of Markdown the posts use: headings, paragraphs, tables and *captions*. */
export default function PostBody({ content }: { content: string }) {
  const blocks = content.trim().split(/\n{2,}/);
  const references = blocks.indexOf('## References');

  return (
    <>
      {blocks.map((block, i) => {
        if (block.startsWith('## '))
          return <h2 key={i} className="mt-10 mb-4 text-2xl font-bold">{block.slice(3)}</h2>;
        if (block.startsWith('### '))
          return <h3 key={i} className="mt-8 mb-3 text-lg font-bold">{block.slice(4)}</h3>;
        if (block.startsWith('|')) return <Table key={i} source={block} />;
        if (/^\*[^*]+\*$/.test(block))
          return <p key={i} className={`mt-6 mb-4 ${muted}`}>{block.slice(1, -1)}</p>;
        if (references >= 0 && i > references)
          return <p key={i} className={`mb-3 pl-6 -indent-6 ${muted}`}>{withLinks(block)}</p>;
        return (
          <p key={i} className="mb-6 leading-relaxed text-gray-700 dark:text-[#E4E6EB]">
            {block}
          </p>
        );
      })}
    </>
  );
}
