/**
 * Renders a schema.org object as a JSON-LD <script> tag. Escapes "</"
 * sequences so a malicious/unexpected value (e.g. a product description
 * containing "</script>") can't break out of the script tag — JSON.stringify
 * alone doesn't protect against this since HTML parsing happens after JS
 * parsing decides the string is complete.
 */
export function JsonLd({ data }: { data: object }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger -- JSON-LD requires raw script content; input is escaped above.
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
