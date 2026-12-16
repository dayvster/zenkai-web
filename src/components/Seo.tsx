import { Link, Meta, Title } from "@solidjs/meta";
import { useLocation } from "@solidjs/router";
import { For } from "solid-js";

export const SITE_URL = "https://zenkai-launcher.netlify.app";
export const SITE_NAME = "Zenkai";
const SITE_TITLE = "Zenkai - Fast App Launcher & Window Switcher";

export type Props = {
  // Shown as "Title | Zenkai"; leave it out for the site's own title.
  title?: string;
  description: string;
  // Open Graph type: "website" for most pages, "article" for docs.
  type?: "website" | "article";
  // schema.org objects, written as JSON-LD so search engines can show rich results.
  jsonLd?: object | object[];
};

// The absolute, trailing-slash URL of a path. Netlify serves every prerendered page with a
// trailing slash, so canonical URLs, breadcrumbs and the sitemap all use one.
export const pageUrl = (path: string) => SITE_URL + path.replace(/\/?$/, "/");

// The title, description, canonical URL and structured data for one page, used by search
// engines and link previews.
export const Seo = (props: Props) => {
  const location = useLocation();
  const title = () => (props.title ? `${props.title} | ${SITE_NAME}` : SITE_TITLE);
  const url = () => pageUrl(location.pathname);
  const jsonLd = () => (props.jsonLd ? [props.jsonLd].flat() : []);

  return (
    <>
      <Title>{title()}</Title>
      <Meta name="description" content={props.description} />
      <Meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      <Link rel="canonical" href={url()} />
      <Meta property="og:type" content={props.type ?? "website"} />
      <Meta property="og:title" content={title()} />
      <Meta property="og:description" content={props.description} />
      <Meta property="og:url" content={url()} />
      <Meta name="twitter:title" content={title()} />
      <Meta name="twitter:description" content={props.description} />
      <For each={jsonLd()}>{(data) => <JsonLd data={data} />}</For>
    </>
  );
};

export const JsonLd = (props: { data: object }) => (
  // "<" is escaped so a string in the data can never close the script tag.
  <script type="application/ld+json" innerHTML={JSON.stringify(props.data).replace(/</g, "\\u003c")} />
);

export default Seo;
