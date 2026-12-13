import React from 'react';
import Head from '@docusaurus/Head';
import OriginalMetadata from '@theme-original/BlogPostPage/Metadata';

export default function BlogPostPageMetadata() {
  return (
    <>
      <OriginalMetadata />
      <Head>
        <meta property="og:site_name" content="Atlas DePIN" />
      </Head>
    </>
  );
}
