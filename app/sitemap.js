export default function sitemap() {
  const baseUrl = 'https://gooddrivingschool.au';
  const routes = ['', '/lessons', '/packages', '/locations', '/instructors', '/testimonials', '/book-now', '/contact', '/careers', '/locations/melbourne-cbd', '/locations/carlton', '/locations/fitzroy', '/locations/brunswick', '/locations/richmond', '/locations/south-yarra', '/locations/footscray', '/locations/preston', '/locations/coburg', '/locations/essendon'];
  return routes.map((route) => ({ url: `${baseUrl}${route}`, lastModified: new Date(), changeFrequency: route === '' ? 'weekly' : 'monthly', priority: route === '' ? 1 : 0.8 }));
}
