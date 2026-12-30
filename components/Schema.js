const siteUrl = 'https://gooddrivingschool.au/';

const offers = [
  ['1 hour driving lesson', '75'],
  ['5 hour driving lesson package', '340'],
  ['10 hour driving lesson package', '650'],
  ['15 hour driving lesson package', '945'],
].map(([name, price]) => ({
  '@type': 'Offer',
  itemOffered: { '@type': 'Service', name },
  price,
  priceCurrency: 'AUD',
}));

const siteSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['LocalBusiness','EducationalOrganization'],
      '@id': `${siteUrl}#business`,
      name: 'Good Driving School',
      url: siteUrl,
      telephone: '+61 450 930 285',
      email: 'info@gooddrivingschool.com.au',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '377 Russell Street',
        addressLocality: 'Melbourne',
        addressRegion: 'VIC',
        postalCode: '3000',
        addressCountry: 'AU',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: -37.807831,
        longitude: 144.965317,
      },
      areaServed: { '@type': 'City', name: 'Melbourne' },
      openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'], opens: '00:00', closes: '23:59' },
      makesOffer: offers,
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '5.0',
        reviewCount: 333,
        bestRating: '5',
        worstRating: '1',
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}#website`,
      name: 'Good Driving School',
      url: siteUrl,
      publisher: { '@id': `${siteUrl}#business` },
    },
  ],
};

function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  );
}

export function SiteSchema() {
  return <JsonLd data={siteSchema} />;
}

export function FaqSchema({ items }) {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${siteUrl}#faq`,
    mainEntity: items.map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };
  return <JsonLd data={faqSchema} />;
}
